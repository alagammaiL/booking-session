import { ComponentPropsWithoutRef } from "react";
import { Link } from "react-router-dom";
type ButtonAsLinkProps = {
  to: string;
  textOnly?: boolean;
} & ComponentPropsWithoutRef<typeof Link>;
type NormalButtonprops = {
  textOnly?: boolean;
} & ComponentPropsWithoutRef<"button">;
type ButtonProps = ButtonAsLinkProps | NormalButtonprops;
export default function Button(props: ButtonProps) {
  function isButton(
    props: ButtonAsLinkProps | NormalButtonprops,
  ): props is ButtonAsLinkProps {
    return "to" in props;
  }
  if (isButton(props)) {
    return (
      <Link
        {...props}
        className={`button ${props.textOnly ? "button--text-only" : ""}`}
      >
        {props.children}
      </Link>
    );
  }
  return (
    <button
      {...props}
      className={`button ${props.textOnly ? "button--text-only" : ""}`}
    >
      {props.children}
    </button>
  );
}
