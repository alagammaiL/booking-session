import { ComponentPropsWithoutRef } from "react";

type Inputprops = {
  label: string;
  type: string;
  name: string;
} & ComponentPropsWithoutRef<"input">;
export default function Input({ label, name, type, ...props }: Inputprops) {
  return (
    <div className="control">
      <label htmlFor="name">{label}</label>
      <input id={name} name={name} type={type} {...props} />
    </div>
  );
}
