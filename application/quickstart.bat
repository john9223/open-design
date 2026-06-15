@echo off
REM Quick start script for Windows

echo 🚀 Starting Open Design Orchestrator...
echo.

REM Check if backend directory exists
if not exist "backend" (
    echo ❌ Backend directory not found!
    exit /b 1
)

REM Check if frontend directory exists
if not exist "frontend" (
    echo ❌ Frontend directory not found!
    exit /b 1
)

echo 1. Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    cd ..
    exit /b 1
)
echo ✓ Backend dependencies installed
cd ..

echo.
echo 2. Installing frontend dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    exit /b 1
)
echo ✓ Frontend dependencies installed
cd ..

echo.
echo Next steps:
echo.
echo Terminal 1 - Start Backend:
echo   cd backend ^&^& npm run dev
echo.
echo Terminal 2 - Start Frontend:
echo   cd frontend ^&^& npm run dev
echo.
echo Terminal 3 - Start Open Design Daemon:
echo   cd ..\open-design ^&^& pnpm --filter @open-design/daemon dev
echo.
echo Then open http://localhost:3000 in your browser
echo.
pause
