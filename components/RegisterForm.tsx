import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useAuth } from '../context/AuthContext';

type RegisterFormValues = { email: string; password: string };
type RegisterFormProps = { onSubmit?: (values: RegisterFormValues) => Promise<void> | void };

export default function RegisterForm({ onSubmit }: RegisterFormProps) {
  const { register } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Form validation state
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Validation functions
  const validateEmail = (email: string): string | null => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return null;
  };

  const validatePassword = (password: string): string | null => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters long';
    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setEmailError(null);
    setPasswordError(null);
    
    const data = new FormData(event.currentTarget);
    const values = {
      email: String(data.get('email') || ''),
      password: String(data.get('password') || ''),
    };

    // Validate form fields
    const emailValidation = validateEmail(values.email);
    const passwordValidation = validatePassword(values.password);

    if (emailValidation) {
      setEmailError(emailValidation);
    }
    if (passwordValidation) {
      setPasswordError(passwordValidation);
    }

    // If there are validation errors, don't submit
    if (emailValidation || passwordValidation) {
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      if (onSubmit) {
        await onSubmit(values);
      } else {
        await register(values.email, values.password);
      }
      setSuccess('Account created. You can sign in now.');
    } catch (e) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <div className="grid gap-1">
        <Label htmlFor="email">Email</Label>
        <Input 
          id="email" 
          name="email" 
          type="email" 
          placeholder="you@example.com" 
          required 
          className={emailError ? 'border-red-500' : ''}
        />
        {emailError && <p className="text-sm text-red-600">{emailError}</p>}
      </div>
      <div className="grid gap-1">
        <Label htmlFor="password">Password</Label>
        <Input 
          id="password" 
          name="password" 
          type="password" 
          placeholder="••••••••" 
          required 
          className={passwordError ? 'border-red-500' : ''}
        />
        {passwordError && <p className="text-sm text-red-600">{passwordError}</p>}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating…' : 'Create account'}
      </Button>
    </form>
  );
}


