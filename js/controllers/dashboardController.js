angular.module('queuingApp')
    .controller('DashboardController', ['$scope', 'MockDataService', function($scope, MockDataService) {
        $scope.topRestaurants = [];
        $scope.events = [];

        // Load top restaurants
        $scope.loadTopRestaurants = function() {
            $scope.topRestaurants = MockDataService.getTopRestaurants(11);
        };

        // Load active events
        $scope.loadEvents = function() {
            $scope.events = MockDataService.getActiveEvents();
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

        // Initialize
        $scope.loadTopRestaurants();
        $scope.loadEvents();
    }]);
