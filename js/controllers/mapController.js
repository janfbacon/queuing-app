angular.module('queuingApp')
    .controller('MapController', ['$scope', 'MockDataService', function($scope, MockDataService) {
        var map;
        var userMarker = null;
        var restaurantMarkers = [];
        var restaurants = [];
        var userLocation = null;
        var isLocationConfirmed = false;

        $scope.userLocation = null;
        $scope.isLocationConfirmed = false;
        $scope.restaurants = [];
        $scope.selectedRestaurant = null;
        $scope.showBookingModal = false;
        $scope.bookingData = {
            date: '',
            time: '',
            guests: 1
        };
        $scope.upcomingReservation = null;

        // Initialize map
        function initMap() {
            // Default location (New York City)
            var defaultLocation = [ -74.0060, 40.7128 ]; // [lng, lat] for MapLibre
            
            map = new maplibregl.Map({
                container: 'map',
                style: 'https://demotiles.maplibre.org/style.json', // Free OpenStreetMap style
                center: defaultLocation,
                zoom: 13
            });

            // Add navigation controls
            map.addControl(new maplibregl.NavigationControl(), 'top-right');
            map.addControl(new maplibregl.FullscreenControl(), 'top-right');

            // Wait for map to load
            map.on('load', function() {
                // Add click listener to map
                map.on('click', function(e) {
                    if (!isLocationConfirmed) {
                        var lng = e.lngLat.lng;
                        var lat = e.lngLat.lat;
                        setUserLocation(lat, lng);
                    }
                });

                // Try to get user's current location
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        function(position) {
                            var lat = position.coords.latitude;
                            var lng = position.coords.longitude;
                            map.setCenter([lng, lat]);
                            setUserLocation(lat, lng);
                        },
                        function(error) {
                            console.log('Geolocation error:', error);
                        }
                    );
                }
            });
        }

        // Create custom marker element
        function createMarkerElement(color, size) {
            var el = document.createElement('div');
            el.className = 'map-marker';
            el.style.backgroundColor = color;
            el.style.width = size + 'px';
            el.style.height = size + 'px';
            el.style.borderRadius = '50%';
            el.style.border = '2px solid white';
            el.style.cursor = 'pointer';
            el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
            return el;
        }

        // Set user location
        function setUserLocation(lat, lng) {
            userLocation = { lat: lat, lng: lng };
            $scope.$apply(function() {
                $scope.userLocation = userLocation;
            });

            // Remove existing marker
            if (userMarker) {
                userMarker.remove();
            }

            // Create marker element
            var el = createMarkerElement('#4285F4', 20);
            
            // Add new marker
            userMarker = new maplibregl.Marker({
                element: el,
                anchor: 'center'
            })
            .setLngLat([lng, lat])
            .addTo(map);

            // Center map on user location
            map.setCenter([lng, lat]);
        }

        // Confirm location and show restaurants
        $scope.confirmLocation = function() {
            if (!userLocation) {
                alert('Please select a location on the map first.');
                return;
            }

            isLocationConfirmed = true;
            $scope.isLocationConfirmed = true;

            // Get nearby restaurants
            restaurants = MockDataService.getNearbyRestaurants(
                userLocation.lat, 
                userLocation.lng, 
                5
            );

            $scope.restaurants = restaurants;

            // Clear existing restaurant markers
            restaurantMarkers.forEach(function(marker) {
                marker.remove();
            });
            restaurantMarkers = [];

            // Add restaurant markers to map
            restaurants.forEach(function(restaurant) {
                var color = restaurant.isOpen ? '#28a745' : '#dc3545';
                var el = createMarkerElement(color, 16);
                
                // Create popup content
                var popupContent = '<div class="map-popup">' +
                    '<h3>' + restaurant.name + '</h3>' +
                    '<p style="color: #666;">' + restaurant.cuisine + '</p>' +
                    '<p style="color: ' + color + '; font-weight: bold;">' +
                    (restaurant.isOpen ? 'Open' : 'Closed') + '</p>' +
                    '</div>';

                var popup = new maplibregl.Popup({ offset: 25 })
                    .setHTML(popupContent);

                var marker = new maplibregl.Marker({
                    element: el,
                    anchor: 'center'
                })
                .setLngLat([restaurant.lng, restaurant.lat])
                .setPopup(popup)
                .addTo(map);

                // Add click listener
                el.addEventListener('click', function() {
                    $scope.$apply(function() {
                        $scope.selectRestaurant(restaurant);
                    });
                });

                restaurantMarkers.push(marker);
            });
        };

        // Reset location
        $scope.resetLocation = function() {
            isLocationConfirmed = false;
            $scope.isLocationConfirmed = false;
            $scope.restaurants = [];
            restaurants = [];

            // Remove all restaurant markers
            restaurantMarkers.forEach(function(marker) {
                marker.remove();
            });
            restaurantMarkers = [];

            // Reinitialize map
            if (map) {
                map.remove();
            }
            initMap();
        };

        // Select restaurant
        $scope.selectRestaurant = function(restaurant) {
            $scope.selectedRestaurant = restaurant;
            
            // Check for upcoming reservation
            var reservation = MockDataService.hasUpcomingReservation(restaurant.id);
            $scope.upcomingReservation = reservation;

            // Center map on restaurant
            map.setCenter([restaurant.lng, restaurant.lat]);
            map.setZoom(15);

            // Open booking modal if no upcoming reservation
            if (!reservation) {
                $scope.showBookingModal = true;
                // Set default booking data
                var tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                $scope.bookingData = {
                    date: tomorrow.toISOString().split('T')[0],
                    time: '19:00',
                    guests: 2
                };
            }
        };

        // Close booking modal
        $scope.closeBookingModal = function() {
            $scope.showBookingModal = false;
            $scope.selectedRestaurant = null;
            $scope.upcomingReservation = null;
        };

        // Submit booking
        $scope.submitBooking = function() {
            if (!$scope.bookingData.date || !$scope.bookingData.time || !$scope.bookingData.guests) {
                alert('Please fill in all booking details.');
                return;
            }

            var bookingDate = new Date($scope.bookingData.date + 'T' + $scope.bookingData.time);
            
            var booking = MockDataService.createBooking(
                $scope.selectedRestaurant.id,
                bookingDate,
                $scope.bookingData.time,
                $scope.bookingData.guests
            );

            alert('Booking confirmed! Your reservation is set for ' + 
                  bookingDate.toLocaleDateString() + ' at ' + 
                  $scope.bookingData.time + ' for ' + 
                  $scope.bookingData.guests + ' guest(s).');

            $scope.closeBookingModal();
        };

        // Format distance
        $scope.formatDistance = function(distance) {
            if (distance < 1) {
                return Math.round(distance * 1000) + ' m';
            }
            return distance.toFixed(1) + ' km';
        };

        // Format rating stars
        $scope.getStars = function(rating) {
            var stars = '';
            var fullStars = Math.floor(rating);
            var hasHalfStar = rating % 1 >= 0.5;
            
            for (var i = 0; i < fullStars; i++) {
                stars += '★';
            }
            if (hasHalfStar) {
                stars += '½';
            }
            return stars;
        };

        // Initialize map when controller loads
        if (typeof maplibregl !== 'undefined') {
            initMap();
        } else {
            // Wait for MapLibre to load
            window.addEventListener('load', function() {
                var checkMaplibre = setInterval(function() {
                    if (typeof maplibregl !== 'undefined') {
                        clearInterval(checkMaplibre);
                        initMap();
                    }
                }, 100);
            });
        }
    }]);
