@echo off
echo ============================================================
echo   OrderSphere - Enterprise Microservices Platform
echo ============================================================
echo.

echo [1/7] Starting Payment Service (port 8081)...
start "Payment Service" cmd /k "cd /d %~dp0backend\payment-service && mvn spring-boot:run -q"
timeout /t 4 /nobreak >nul

echo [2/7] Starting Kitchen Service (port 8082)...
start "Kitchen Service" cmd /k "cd /d %~dp0backend\kitchen-service && mvn spring-boot:run -q"
timeout /t 4 /nobreak >nul

echo [3/7] Starting Delivery Service (port 8083)...
start "Delivery Service" cmd /k "cd /d %~dp0backend\delivery-service && mvn spring-boot:run -q"
timeout /t 4 /nobreak >nul

echo [4/7] Starting Discovery Service - Eureka Registry (port 8761)...
start "Discovery Service" cmd /k "cd /d %~dp0backend\discovery-service && mvn spring-boot:run -q"
echo     Waiting for Eureka to boot...
timeout /t 20 /nobreak >nul

echo [5/7] Starting Order Service with Camunda (port 8080)...
echo     (Starting last so satellite services are ready)
start "Order Service" cmd /k "cd /d %~dp0backend\order-service && mvn spring-boot:run"
echo     Waiting for Order Service to boot...
timeout /t 25 /nobreak >nul

echo [6/7] Starting API Gateway (port 8090)...
start "API Gateway" cmd /k "cd /d %~dp0backend\gateway-service && mvn spring-boot:run -q"
echo     Waiting for Gateway to register with Eureka...
timeout /t 15 /nobreak >nul

echo [7/7] Starting React Frontend...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ============================================================
echo   OrderSphere is LIVE!
echo.
echo   FRONTEND:          http://localhost:5173
echo   API GATEWAY:       http://localhost:8090  (frontend entry)
echo   ORDER SERVICE:     http://localhost:8080
echo   PAYMENT SERVICE:   http://localhost:8081
echo   KITCHEN SERVICE:   http://localhost:8082
echo   DELIVERY SERVICE:  http://localhost:8083
echo   EUREKA DASHBOARD:  http://localhost:8761
echo.
echo   Login:  admin / admin123   (admin role)
echo           customer1 / cust123  (customer role)
echo.
echo   All 7 windows are launching. Allow ~90s for full boot.
echo ============================================================
pause
