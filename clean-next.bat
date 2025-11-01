@echo off
echo Cleaning .next directory...
if exist .next (
  rd /s /q .next
)
echo Creating fresh .next directory...
mkdir .next
echo Done! Now run: npm run dev:win




