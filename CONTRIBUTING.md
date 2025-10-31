# Contributing to DishDiscovery

Thank you for your interest in contributing to DishDiscovery! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a new branch for your feature/fix
4. Make your changes
5. Test your changes thoroughly
6. Submit a pull request

## Development Setup

### Prerequisites

- Node.js (v16+)
- npm or yarn
- AWS Account (for cloud services)
- MySQL database

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/dishdiscovery.git
cd dishdiscovery

# Install backend dependencies
cd dishdiscovery-backend
npm install

# Install frontend dependencies
cd ../dishdiscovery-frontend
npm install
```

## Code Style

- Use ESLint and Prettier for consistent formatting
- Follow React best practices for frontend components
- Use meaningful variable and function names
- Add comments for complex business logic
- Follow RESTful API conventions for backend endpoints

## Commit Messages

Use conventional commit format:

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for test additions/modifications

## Pull Request Process

1. Ensure your code passes all tests
2. Update documentation if needed
3. Add a clear description of changes
4. Reference any related issues
5. Request review from maintainers

## Reporting Issues

When reporting issues, please include:

- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (OS, browser, Node version)

## Feature Requests

We welcome feature suggestions! Please:

- Check if the feature already exists
- Provide clear use case description
- Consider implementation complexity
- Discuss with maintainers before large changes

## Questions?

Feel free to open an issue for questions or reach out to the maintainers directly.
