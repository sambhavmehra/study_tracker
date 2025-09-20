import { AnimatedForm } from '@/components/blocks/animated-signup';

export default function ModernSignInDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <AnimatedForm
        header="Demo Form"
        subHeader="This is a demo of the animated form component"
        fields={[]}
        submitButton="Submit"
        onSubmit={() => {}}
      />
    </div>
  );
}
