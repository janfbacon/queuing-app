angular.module('queuingApp')
    .service('MockDataService', function() {
        var self = this;
        
        // Mock restaurants data
        this.restaurants = [
            {
                id: 1,
                name: 'The Gourmet Kitchen',
                address: '123 Main Street, City Center',
                lat: 40.7128,
                lng: -74.0060,
                rating: 4.8,
                cuisine: 'Italian',
                isOpen: true,
                openingHours: '10:00 AM - 10:00 PM',
                phone: '+1-555-0101',
                image: 'assets/1.jpg'
            },
            {
                id: 2,
                name: 'Sushi Paradise',
                address: '456 Ocean Avenue, Downtown',
                lat: 40.7150,
                lng: -74.0080,
                rating: 4.6,
                cuisine: 'Japanese',
                isOpen: true,
                openingHours: '11:00 AM - 11:00 PM',
                phone: '+1-555-0102',
                image: 'assets/2.jpg'
            },
            {
                id: 3,
                name: 'Burger Haven',
                address: '789 Food Street, Midtown',
                lat: 40.7100,
                lng: -74.0040,
                rating: 4.5,
                cuisine: 'American',
                isOpen: false,
                openingHours: '9:00 AM - 9:00 PM',
                phone: '+1-555-0103',
                image: 'assets/3.jpg'
            },
            {
                id: 4,
                name: 'Spice Garden',
                address: '321 Curry Lane, Uptown',
                lat: 40.7180,
                lng: -74.0100,
                rating: 4.7,
                cuisine: 'Indian',
                isOpen: true,
                openingHours: '12:00 PM - 10:00 PM',
                phone: '+1-555-0104',
                image: 'assets/4.jpg'
            },
            {
                id: 5,
                name: 'Taco Fiesta',
                address: '654 Mexican Boulevard, East Side',
                lat: 40.7050,
                lng: -74.0020,
                rating: 4.4,
                cuisine: 'Mexican',
                isOpen: true,
                openingHours: '10:00 AM - 11:00 PM',
                phone: '+1-555-0105',
                image: 'assets/5.jpg'
            },
            {
                id: 6,
                name: 'Pizza Palace',
                address: '987 Italian Way, West End',
                lat: 40.7200,
                lng: -74.0120,
                rating: 4.3,
                cuisine: 'Italian',
                isOpen: false,
                openingHours: '11:00 AM - 10:00 PM',
                phone: '+1-555-0106',
                image: 'assets/6.jpg'
            },
            {
                id: 7,
                name: 'Dragon Wok',
                address: '147 Asian Street, Chinatown',
                lat: 40.7080,
                lng: -74.0060,
                rating: 4.9,
                cuisine: 'Chinese',
                isOpen: true,
                openingHours: '11:00 AM - 11:00 PM',
                phone: '+1-555-0107',
                image: 'assets/7.jpg'
            },
            {
                id: 8,
                name: 'Steak House Premium',
                address: '258 Meat Avenue, Financial District',
                lat: 40.7140,
                lng: -74.0090,
                rating: 4.8,
                cuisine: 'Steakhouse',
                isOpen: true,
                openingHours: '5:00 PM - 11:00 PM',
                phone: '+1-555-0108',
                image: 'assets/8.jpg'
            },
            {
                id: 9,
                name: 'Mediterranean Breeze',
                address: '369 Olive Street, Riverside',
                lat: 40.7160,
                lng: -74.0070,
                rating: 4.7,
                cuisine: 'Mediterranean',
                isOpen: true,
                openingHours: '11:00 AM - 10:00 PM',
                phone: '+1-555-0109',
                image: 'assets/9.jpg'
            },
            {
                id: 10,
                name: 'Thai Orchid',
                address: '741 Spice Road, Market District',
                lat: 40.7090,
                lng: -74.0050,
                rating: 4.6,
                cuisine: 'Thai',
                isOpen: true,
                openingHours: '12:00 PM - 10:00 PM',
                phone: '+1-555-0110',
                image: 'assets/10.jpg'
            },
            {
                id: 11,
                name: 'French Bistro',
                address: '852 Wine Street, Old Town',
                lat: 40.7130,
                lng: -74.0030,
                rating: 4.9,
                cuisine: 'French',
                isOpen: false,
                openingHours: '5:00 PM - 11:00 PM',
                phone: '+1-555-0111',
                image: 'assets/11.jpg'
            }
        ];

        // Mock user bookings
        this.userBookings = [
            {
                id: 1,
                restaurantId: 2,
                restaurantName: 'Sushi Paradise',
                date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
                time: '19:00',
                guests: 2,
                status: 'confirmed'
            }
        ];

        // Mock events
        this.events = [
            {
                id: 1,
                restaurantId: 1,
                restaurantName: 'The Gourmet Kitchen',
                type: 'buffet',
                title: 'Weekend Brunch Buffet',
                description: 'All-you-can-eat brunch buffet with live cooking stations',
                discount: null,
                startDate: new Date(),
                endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            },
            {
                id: 2,
                restaurantId: 4,
                restaurantName: 'Spice Garden',
                type: 'discount',
                title: 'Happy Hour Special',
                description: '30% off on all appetizers and drinks',
                discount: '30% OFF',
                startDate: new Date(),
                endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
            },
            {
                id: 3,
                restaurantId: 7,
                restaurantName: 'Dragon Wok',
                type: 'discount',
                title: 'Family Dinner Deal',
                description: 'Buy 2 entrees, get 1 free for families',
                discount: 'Buy 2 Get 1 Free',
                startDate: new Date(),
                endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
            },
            {
                id: 4,
                restaurantId: 8,
                restaurantName: 'Steak House Premium',
                type: 'buffet',
                title: 'Sunday BBQ Buffet',
                description: 'Premium BBQ buffet with unlimited sides',
                discount: null,
                startDate: new Date(),
                endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000)
            }
        ];

        // Get restaurants near a location
        this.getNearbyRestaurants = function(lat, lng, radiusKm) {
            radiusKm = radiusKm || 5; // Default 5km radius
            var nearby = [];
            
            for (var i = 0; i < this.restaurants.length; i++) {
                var restaurant = this.restaurants[i];
                var distance = this.calculateDistance(lat, lng, restaurant.lat, restaurant.lng);
                
                if (distance <= radiusKm) {
                    restaurant.distance = distance;
                    nearby.push(restaurant);
                }
            }
            
            // Sort by distance
            nearby.sort(function(a, b) {
                return a.distance - b.distance;
            });
            
            return nearby;
        };

        // Calculate distance between two coordinates (Haversine formula)
        this.calculateDistance = function(lat1, lng1, lat2, lng2) {
            var R = 6371; // Earth's radius in km
            var dLat = (lat2 - lat1) * Math.PI / 180;
            var dLng = (lng2 - lng1) * Math.PI / 180;
            var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                    Math.sin(dLng/2) * Math.sin(dLng/2);
            var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        };

        // Get restaurant by ID
        this.getRestaurantById = function(id) {
            for (var i = 0; i < this.restaurants.length; i++) {
                if (this.restaurants[i].id === id) {
                    return this.restaurants[i];
                }
            }
            return null;
        };

        // Check if user has upcoming reservation
        this.hasUpcomingReservation = function(restaurantId) {
            var now = new Date();
            for (var i = 0; i < this.userBookings.length; i++) {
                var booking = this.userBookings[i];
                if (booking.restaurantId === restaurantId && 
                    booking.date > now && 
                    booking.status === 'confirmed') {
                    return booking;
                }
            }
            return null;
        };

        // Create a booking
        this.createBooking = function(restaurantId, date, time, guests) {
            var restaurant = this.getRestaurantById(restaurantId);
            var newBooking = {
                id: this.userBookings.length + 1,
                restaurantId: restaurantId,
                restaurantName: restaurant ? restaurant.name : 'Unknown',
                date: date,
                time: time,
                guests: guests,
                status: 'confirmed'
            };
            this.userBookings.push(newBooking);
            return newBooking;
        };

        // Get top restaurants by rating
        this.getTopRestaurants = function(limit) {
            limit = limit || 5;
            var sorted = this.restaurants.slice().sort(function(a, b) {
                return b.rating - a.rating;
            });
            return sorted.slice(0, limit);
        };

        // Get active events
        this.getActiveEvents = function() {
            var now = new Date();
            return this.events.filter(function(event) {
                return event.startDate <= now && event.endDate >= now;
            });
        };
    });
