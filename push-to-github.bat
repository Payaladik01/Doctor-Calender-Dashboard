@echo off
echo ========================================
echo  Doctor's Calendar Dashboard
echo  GitHub Push Script
echo ========================================
echo.

REM Check if git is configured
git config user.name >nul 2>&1
if errorlevel 1 (
    echo [STEP 1] Configuring Git...
    echo.
    set /p username="Enter your name: "
    set /p email="Enter your email: "
    git config --global user.name "%username%"
    git config --global user.email "%email%"
    echo Git configured successfully!
    echo.
) else (
    echo [STEP 1] Git already configured
    echo.
)

REM Commit the code
echo [STEP 2] Creating commit...
git add .
git commit -m "Initial commit: Doctor's Calendar Dashboard with week view and Figma design"
echo Commit created successfully!
echo.

REM Get GitHub username and repo name
echo [STEP 3] GitHub Repository Setup
echo.
echo Please create a repository on GitHub first:
echo 1. Go to https://github.com/new
echo 2. Name it: doctor-calendar-dashboard
echo 3. Don't initialize with README
echo 4. Click 'Create repository'
echo.
set /p github_username="Enter your GitHub username: "
set /p repo_name="Enter repository name (default: doctor-calendar-dashboard): "

if "%repo_name%"=="" set repo_name=doctor-calendar-dashboard

REM Add remote and push
echo.
echo [STEP 4] Pushing to GitHub...
git remote remove origin 2>nul
git remote add origin https://github.com/%github_username%/%repo_name%.git
git branch -M main
git push -u origin main

echo.
echo ========================================
echo  SUCCESS! Code pushed to GitHub
echo  Repository: https://github.com/%github_username%/%repo_name%
echo ========================================
echo.
pause
