import base64

profile_data = base64.b64decode(
    '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFwABAQEBAAAAAAAAAAAAAAAAAAIDBv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8Ai//Z'
)
project_data = base64.b64decode(
    'iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABx0lEQVR4Xu3ZMQrCQBBF4RXFJCJZEiZsQ0JFlbAE1LCGCwGOzKt2thI4inhfd7NYiRBWJ64+PG/7588eDgggAACCCCAAAIIIDfh9yj0OoTccru9jSx9uY8A8T7k4p2LXw2tHi7X2KA2j68a5/njDAj+FpFd1iXl6TMdGKWzWA+zPfCG/UfPXYbaknq+anYbfewj6iKYuIXmLRmUx1DURk7DSi7T6YwziWbioP1C4EDpJBz59iYcZPwTntr8vyhtZjNfkNDC0otPqgG3f0k6XYu/SkPG9B6z57PwdktBse2uR2G0N1I4jONyA3GbeGdl0LIFlwX3Q1efRkJqH3kBm8s6nSX6GQw9t0Pn1rF0yR7odLk60suAjxwq43Ib1kIMcfzQjaiSUkmtN7iXDD8cY+n0MclT0x7M4F+HKoJwzVRp2k47CtAajI7Mdo7AfmwWFZdH/gfS+oSaPoA3ciUg2pN5uAOHGg5TV4zMezGIp0EnVv1NxvYOO3vLUsJtrR7GQw3HasbqZ4tCZP0PuVa4hPnPX+9T8/ntxpz25lAIOGGGAAAIIIIB/4ArwGxW4cMqTQAAAABJRU5ErkJggg=='
)

with open('public/images/profile.jpg', 'wb') as f:
    f.write(profile_data)

with open('public/images/project1.png', 'wb') as f:
    f.write(project_data)
