"use client";

import React from "react";
import { InputContainer, InputVariant } from "./Input.styles";

export type { InputVariant };

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: InputVariant;
}

export function Input({ variant = "default", ...props }: InputProps) {
  return <InputContainer $variant={variant} {...props} />;
}

