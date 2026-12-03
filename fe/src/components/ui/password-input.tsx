import { useState, type ComponentProps } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import EyeOn from "../icons/EyeOn";
import EyeOff from "../icons/EyeOff";

const PasswordInput = (props: ComponentProps<"input">) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <InputGroup className="h-14">
      <InputGroupInput
        type={isVisible ? "text" : "password"}
        className="h-14"
        {...props}
      />
      <InputGroupAddon
        align="inline-end"
        onClick={() => setIsVisible(!isVisible)}
        className="text-muted hover:text-text size-11"
      >
        {isVisible ? <EyeOff /> : <EyeOn />}
      </InputGroupAddon>
    </InputGroup>
  );
};

export default PasswordInput;
