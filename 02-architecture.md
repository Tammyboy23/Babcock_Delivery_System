## Our Shape-of-System Decision
We have decided to use a 3-tier client-server architecture with a modular approach for Babcock Delivery System. The System will be developed as a responsive web application that students, staff, shop owners, delivery personnel and administrators can access through thier different devices.
The Archictecture will consist of three main layers:

1. **Presentation Layer**: This is the frontrnd where users interact with the sysytem, browse products, place orders and tract deliveries.
2. **Application Layer**. This is the backend responsible for processing request, managing user accounts, handling orders, processing payments and managing deliveries.
3. **Database Layer**: This Stores important information such as User Details. Login Credentials, Products, Orders, Payment Records and Delivery Information. 

## REASON FOR OUR DECISION
We chose this architecture beacuse it is suitable for the type of project we are working with in terms of the size and purpose. It is easier to develop, maintain and manage compared to other types of architectures. It aloows us to develop different modules that are interconnected to reach a specific goal which is to come up with a fuctioning web application. We also wanted the application to be web based beacuse it will be easier to update and retrieve information without the user necessarily clicking an update button. 

## DATABASE DECISION AND HOW WE PLAN TO HOST IT
We have decided to use PostgreSQL as our database management system and Supabase as our cloud database hosting platform which will be use to manage our PostgreSQL database. Our database will be hosted online so that the different users of our Delievery System can access and updated information through the application. Tha database will store important information such as user accounts, shop details, available products, customer orders, payment records and delivery information.
We chose Supabase because it is cost effective, provides security features and allows us to manage our databes without maintaining our own physical server. It also gives us the opportunity to upgrade as the system grows. Through this, our backend will effectively communicate with the hosted database to retrieve, store and update required information.

## WHAT WE PLAN TO BUY
1. Supabase - use it to host our PostgreSQL database
2. Paystack - We will use to process between the parties involved securely
3. Website Hosting - We will use a hosting provider.
4. Domain Name
5. Email Service - A business email is most times not free, so we migh have to buy it.

## WHAT WE PLAN TO BUILD
1. User Registration and Login
2. Product Catalouge
3. Shopping Cart
4. Order Management
5. Delevery Management
6. Admin Dashboard
7. Order Tracking
8. Search and Filtering