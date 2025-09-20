# Modern Animated Sign-In Component

A beautiful, modern animated sign-in component built with React, TypeScript, Tailwind CSS, and Framer Motion. This component features stunning animations, ripple effects, and orbiting technology icons.

## Features

- ✨ **Modern Design**: Clean, professional UI with gradient backgrounds and smooth animations
- 🎭 **Advanced Animations**: Box reveal animations, ripple effects, and orbiting technology icons
- 🔐 **Form Validation**: Built-in email and password validation
- 📱 **Responsive**: Works perfectly on desktop and mobile devices
- 🎨 **Dark Mode Support**: Automatic dark/light mode detection
- 🔍 **Interactive Elements**: Hover effects and smooth transitions
- 🛡️ **TypeScript**: Full type safety and IntelliSense support

## Components

### Core Components

1. **Input** - Animated input field with hover effects
2. **BoxReveal** - Animation component that reveals content with a sliding box effect
3. **Ripple** - Creates expanding ripple animations
4. **OrbitingCircles** - Creates orbiting animations around a central point
5. **TechOrbitDisplay** - Displays technology icons in an orbital pattern
6. **AnimatedForm** - Complete form component with validation and animations
7. **AuthTabs** - Tab-based authentication interface

### Demo Components

- **Demo** - Complete demo showcasing all features
- **ModernSignInDemo** - Page component for the demo

## Installation

1. Install the required dependencies:
```bash
npm install motion
```

2. Copy the component files to your project:
   - `src/components/blocks/modern-animated-sign-in-fixed.tsx`
   - `src/components/blocks/demo-fixed.tsx`
   - `src/pages/ModernSignInDemo.tsx`

3. Update your Tailwind configuration to include the custom animations:
   - Use `tailwind.config-updated.js` as your new config file

4. Update your Vite configuration:
   - Use `vite.config-updated.ts` as your new config file

5. Add the demo route to your App component:
   - Use `src/App-updated.tsx` as your new App component

## Usage

### Basic Usage

```tsx
import { AnimatedForm } from '@/components/blocks/modern-animated-sign-in-fixed';

function MySignInForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission
  };

  const formFields = {
    header: 'Welcome back',
    subHeader: 'Sign in to your account',
    fields: [
      {
        label: 'Email',
        required: true,
        type: 'email' as const,
        placeholder: 'Enter your email',
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          setFormData(prev => ({ ...prev, email: event.target.value }))
      },
      {
        label: 'Password',
        required: true,
        type: 'password' as const,
        placeholder: 'Enter your password',
        onChange: (event: ChangeEvent<HTMLInputElement>) =>
          setFormData(prev => ({ ...prev, password: event.target.value }))
      }
    ],
    submitButton: 'Sign in',
    textVariantButton: 'Forgot password?'
  };

  return (
    <AnimatedForm
      {...formFields}
      onSubmit={handleSubmit}
      googleLogin="Continue with Google"
    />
  );
}
```

### Complete Demo

Visit `/demo` in your application to see the full demo with:
- Animated background with ripple effects
- Orbiting technology icons
- Complete sign-in form with validation
- Google OAuth integration UI
- Responsive design

## Customization

### Colors and Styling

The component uses CSS custom properties for easy theming:

```css
:root {
  --skeleton: #5046e6; /* Box reveal animation color */
  --background: #ffffff;
  --foreground: #000000;
  /* ... other CSS variables */
}
```

### Animation Timing

Adjust animation durations by modifying the `duration` prop:

```tsx
<BoxReveal duration={0.5}>
  <h2>Your Content</h2>
</BoxReveal>
```

### Orbiting Icons

Customize the orbiting icons by modifying the `iconsArray`:

```tsx
const iconsArray = [
  {
    component: () => <YourIcon />,
    className: 'size-[30px]',
    duration: 20,
    delay: 10,
    radius: 100,
    path: true,
    reverse: false
  }
];
```

## Props

### AnimatedForm Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `header` | string | - | Main heading text |
| `subHeader` | string | - | Subtitle text |
| `fields` | Field[] | - | Array of form fields |
| `submitButton` | string | - | Submit button text |
| `textVariantButton` | string | - | Secondary button text |
| `errorField` | string | - | Error message to display |
| `fieldPerRow` | number | 1 | Number of fields per row |
| `onSubmit` | function | - | Form submission handler |
| `googleLogin` | string | - | Google login button text |
| `goTo` | function | - | Navigation handler |

### Field Type

```tsx
type Field = {
  label: string;
  required?: boolean;
  type: 'text' | 'email' | 'password';
  placeholder?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};
```

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Dependencies

- React 18+
- TypeScript 4.5+
- Tailwind CSS 3.0+
- Framer Motion 10.0+
- Lucide React (for icons)

## License

MIT License - feel free to use in your projects!

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## Support

For questions or support, please open an issue on GitHub or contact the development team.
