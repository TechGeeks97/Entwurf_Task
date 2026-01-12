"use client";

import React from "react";
import { ButtonContainer } from "./Button.styles";

export type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({ variant = "primary", children, ...props }: ButtonProps) {
  return (
    <ButtonContainer $variant={variant} {...props}>
      {children}
    </ButtonContainer>
  );
}


