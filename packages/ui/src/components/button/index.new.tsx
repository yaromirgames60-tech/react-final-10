import React from "react";

import cn from "classnames";

import "./contract.css";

export interface ButtonProps {
  /** Назначение кнопки */
  kind?: "primary" | "secondary" | "danger";
  /** Оформление кнопки (заливка / обводка) */
  filled?: boolean;
  /** Иконка кнопки */
  icon?: React.ReactNode;
  /** Размер кнопки */
  size?: "sm" | "md" | "lg";
  /** Содержимое кнопки */
  children?: React.ReactNode;
  /** Лейбл кнопки (альтернатива children, используется в стори) */
  label?: string;
  /** Дополнительные CSS-классы */
  className?: string;
  /** Обработчик кликов */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** CSS-стили */
  style?: React.CSSProperties;
  /** Тип (обычная или для отправки форм) */
  type?: "button" | "submit";
  /** Состояние */
  disabled?: boolean;
}

/**
 * Основной UI-компонент для пользовательских взаимодействий.
 *
 * Формирует классы согласно контракту RealWorld:
 * `btn btn-{size} btn[-outline]-{kind}` + переданные дополнительные классы.
 */
export const Button = ({
  kind = "primary",
  filled = true,
  icon,
  type = "button",
  size = "md",
  children,
  label,
  className,
  disabled = false,
  onClick,
  style = {},
}: ButtonProps) => {
  const variantClass = filled ? `btn-${kind}` : `btn-outline-${kind}`;

  return (
    <button
      className={cn(
        "btn",
        { "btn-sm": size === "sm", "btn-lg": size === "lg" },
        variantClass,
        className,
      )}
      style={style}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {icon}
      {children ?? label}
    </button>
  );
};

export default Button;
