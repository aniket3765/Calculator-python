class Calculator:
    def __init__(self, a: float, b: float):
        self.a = a
        self.b = b

    def add(self) -> float:
        return self.a + self.b

    def subtract(self) -> float:
        return self.a - self.b

    def multiply(self) -> float:
        return self.a * self.b

    def divide(self) -> float:
        if self.b == 0:
            raise ValueError("Cannot divide by zero")
        return self.a / self.b

    def calculate(self, operator: str) -> float:
        if operator == "+":
            return self.add()
        elif operator == "-":
            return self.subtract()
        elif operator == "*":
            return self.multiply()
        elif operator == "/":
            return self.divide()
        else:
            raise ValueError(f"Invalid operator. Use one of ['+', '-', '*', '/']")
