import { useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import EyeOn from "../icons/EyeOn";
import EyeOff from "../icons/EyeOff";

interface PropTypes {
  id: string;
  placeholder: string;
}

const PasswordInput = (props: PropTypes) => {
  const { id, placeholder } = props;
  const [isVisible, setIsVisible] = useState(false);

  return (
    <InputGroup className="h-14">
      <InputGroupInput
        type={isVisible ? "text" : "password"}
        id={id}
        placeholder={placeholder}
        className="h-14"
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
