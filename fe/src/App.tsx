import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./components/ui/card";
import { Input } from "./components/ui/input";

function App() {
  return (
    <div className="max-w-sm">
      <Card>
        <CardHeader>Register</CardHeader>
        <CardContent>
          <Input></Input>
          <Input></Input>
          <Input></Input>
        </CardContent>
        <CardFooter>
          <Button>Register</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default App;
