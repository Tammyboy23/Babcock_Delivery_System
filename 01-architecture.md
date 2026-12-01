QUESTION 1;DETERMINE THE ARCHITECTURAL LAYER AND STEPS

THE ARCHITECTURAL LAYER

The School shop delivery system is designed using the 3-tier architecture.This architecture divides the system into three major layers; 
The presentation Layer,the application/business logic layer and the data layer.
Each layer performs a specific function and communicates with the other layers to ensure that the system operates efficiently
1. Presentation Layer(frontend):This is the interface users interact with.It displays the interactive 2D campus map,shop locations,shop pages,products,cart,checkout and dashboards for different users.

2. Application/Business Logic Layer (Backend):This layer processes user's requests and manages the system operations,including authentication,product management,order processing,payments,shop management,map navigation and delivery tracking

3. Data layer(Database):This layer stores and retrieves information such as user accounts,shop details,products,prices,shop locations on the map,orders,paayments and delivery records

SYSTEM STEPS

    1. User opens the application and views the interactive 2D campus map
    2. User navigates the map to locate and select a shop
    3. The system displays the selected shop's details, products and services
    4. User selects items and adds them to the shopping cart
    5. User places an order, selects a delivery location and makes payment
    6. Shop owner receives and prepares the order
    7. Delivery personnel are assigned to deliver the order
    8. User tracks the order until it is successfully delivered

QUESTION 2 = Define the components of the backend:

1. Authentication Component:Handles user registration, login, password security and access permissions.

2. User Management Component:Manages students, staff, shop owners, delivery personnel and administrators.

3. Shop Management Component:Manages shop profiles, names, descriptions, opening hours and locations on the campus map.

4. Product Management Component:Handles products, services, prices, descriptions, images and stock availability.

5. Campus Map Component:Manages the interactive 2D campus map, shop positions, buildings, landmarks and walkways.

6. Location & Navigation Component:Helps users locate shops, identify their current location and navigate to selected shops or delivery destinations.

7. Cart Component:Manages selected products, quantities and cart totals.

8. Order Management Component:Processes orders, validates items, calculates costs and manages order status.

9. Payment Component:Processes payments and verifies successful transactions.

10. Delivery Management Component:Assigns delivery personnel and manages delivery operations.

11. Order Tracking Component:Updates and displays the progress of orders from preparation to delivery.

12. Notification Component:Sends order, payment and delivery updates to users.

13. Admin Component:Allows administrators to manage users, shops, monitor activities and oversee the system.

14. Database Component:Stores and retrieves users, shops, products, map locations, orders, payments and delivery records.

QUESTION 3 = Explain why you chose the technology:

1. React.js(Frontend):We chose React because it helps us build the pages users will see and interact with, such as the campus map, shops, products and shopping cart.

2. Node.js(Backend):We chose Node.js because it helps the system process users' requests, such as ordering products, checking shops and tracking deliveries.

3. Express.js:We chose Express because it makes it easier for the backend to communicate with the frontend and handle different requests.

4. PostgreSQL (Database):We chose PostgreSQL because we need a place to store user's details, shops, products, orders, payments and other information.

5. SVG(2D Campus Map):We chose SVG because it allows us to draw the school map in 2D, show shops in their actual locations, and allow users to click, zoom and navigate around the map.

6. Geolocation API:We chose this because it can help identify the user's current location, making it easier to locate shops and choose where orders should be delivered.

7. JWT(Authentication):We chose JWT to help confirm that a user is logged in and allow only authorized users to access certain parts of the system

8. Paystack(Payment):We chose Paystack because it allows users to pay for their orders online conveniently

9. GitHub:We chose GitHub because they help our group members work together,save our code,track changes and combine our work.
