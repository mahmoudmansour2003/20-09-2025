# Backend Setup Guide

## Prerequisites

1. **Java 21** - Download and install from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://adoptium.net/)
2. **Maven** - Usually comes with the project (mvnw wrapper)

## Quick Start

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Start the Spring Boot Application
```bash
# On Windows
./mvnw.cmd spring-boot:run

# On macOS/Linux
./mvnw spring-boot:run
```

### 3. Verify Backend is Running
The backend should start on port 8084. You can verify by:
- Opening http://localhost:8084 in your browser
- Checking the console output for "HORIZOP ENERGY Backend Application started successfully!"

## Troubleshooting

### Java Not Found
If you get "java: command not found":
1. Install Java 21
2. Add Java to your PATH environment variable
3. Restart your terminal

### Port Already in Use
If port 8084 is already in use:
1. Find the process using the port: `netstat -ano | findstr :8084`
2. Kill the process or change the port in `backend/src/main/resources/application.properties`

### Database Issues
The application uses H2 in-memory database by default, so no external database setup is required.

## API Endpoints

Once running, the backend provides these main endpoints:
- `GET /api/admin/dashboard/stats` - Dashboard statistics
- `GET /api/admin/users` - User management
- `GET /api/admin/products` - Product management
- `GET /api/admin/orders` - Order management
- And many more...

## Frontend Integration

The frontend is configured to connect to `http://localhost:8084`. Once the backend is running, the admin panel should display real data instead of the connection warning. 