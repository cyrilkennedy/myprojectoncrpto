import { useState, useEffect } from "react";

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const [strength, setStrength] = useState(0);
  const [strengthText, setStrengthText] = useState("Password strength");

  useEffect(() => {
    const checks = [
      password.length >= 8,
      /[a-z]/.test(password),
      /[A-Z]/.test(password),
      /[0-9]/.test(password),
      /[^A-Za-z0-9]/.test(password)
    ];

    const strengthScore = checks.filter(Boolean).length;
    setStrength(strengthScore);

    const strengthTexts = ['Very Weak', 'Weak', 'Good', 'Strong'];
    if (strengthScore > 0) {
      setStrengthText(`Password strength: ${strengthTexts[Math.min(strengthScore - 1, 3)]}`);
    } else {
      setStrengthText('Password strength');
    }
  }, [password]);

  const getBarColor = (index: number) => {
    if (index >= strength) return 'bg-gray-200';
    
    if (strength <= 1) return 'bg-danger-500';
    if (strength <= 2) return 'bg-yellow-600';
    if (strength <= 3) return 'bg-success-400';
    return 'bg-success-500';
  };

  return (
    <div className="mt-2">
      <div className="flex space-x-1" data-testid="password-strength-bars">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className={`h-1 flex-1 rounded ${getBarColor(index)}`}
            data-testid={`strength-bar-${index + 1}`}
          />
        ))}
      </div>
      <p className="text-xs text-gray-600 mt-1" data-testid="password-strength-text">
        {strengthText}
      </p>
    </div>
  );
}
