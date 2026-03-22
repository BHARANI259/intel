import sys
import re

code = sys.stdin.read()

# Remove unnecessary spaces
code = re.sub(r'\s+', ' ', code)

# Remove unused variable declarations (basic demo)
code = re.sub(r'int\s+\w+;\s*', '', code)

# Convert printf to cout (C → C++)
code = code.replace("printf", "std::cout <<")

# Improve for loop formatting
code = code.replace("for(", "for (")

# Add simple formatting
formatted_code = code.replace("{", "{\n").replace("}", "\n}")

print("/* Optimized Code */\n")
print(formatted_code)