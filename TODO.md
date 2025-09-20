# Fix Login/Onboarding Account Creation Issue

## Issues Identified:
- LoginForm.tsx has dual login/signup functionality
- Auth store allows account creation from login context
- animated-signup.tsx may be creating accounts

## Steps to Complete:

### 1. Fix LoginForm.tsx
- [ ] Remove signup toggle functionality
- [ ] Remove signUp function calls
- [ ] Remove confirmPassword field and related logic
- [ ] Keep only login functionality
- [ ] Update UI to show only login form

### 2. Update Auth Store
- [ ] Remove signUp function from login context
- [ ] Ensure login only works with existing accounts
- [ ] Keep profile update functionality for onboarding

### 3. Review animated-signup.tsx
- [ ] Determine if this component should be removed
- [ ] Ensure it doesn't create new accounts
- [ ] Remove or repurpose if necessary

### 4. Test Changes
- [ ] Verify login only works with existing accounts
- [ ] Verify onboarding only updates profiles
- [ ] Confirm no new account creation occurs
