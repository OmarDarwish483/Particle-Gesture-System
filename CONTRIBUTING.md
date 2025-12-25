# Contributing to Particle Gesture System

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs
- Check if the issue already exists
- Provide detailed description of the bug
- Include browser, OS, and webcam setup info
- Attach screenshots or videos if possible

### Suggesting Features
- Describe the feature clearly
- Explain the use case
- Provide mock-ups or examples if helpful
- Consider performance impact

### Pull Requests
1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Commit: `git commit -m 'Add amazing feature'`
5. Push: `git push origin feature/amazing-feature`
6. Open Pull Request with clear description

## 📋 Development Guidelines

### Code Style
- Use clear, readable variable names
- Add comments for complex logic
- Keep functions focused and small
- Use consistent indentation (4 spaces)

### Adding New Shapes
1. Create `calculateNewShape()` function
2. Generate particle positions in Float32Array
3. Add to initialization in `init()`
4. Add dropdown option in HTML
5. Add case statement in `animate()`
6. Test with all gestures

### Testing
- Test on multiple browsers
- Test responsive breakpoints
- Verify gesture detection
- Check performance with varied particle counts

## 🎨 Design Principles
- Keep UI minimal and focused
- Ensure mobile responsiveness
- Maintain performance (60fps target)
- Use consistent color scheme (cyan glow)

## 📝 Commit Messages
- Use clear, descriptive messages
- Start with action verb (Add, Fix, Update, Remove)
- Reference issues when applicable: "Fix #123"

## 🚀 Deployment
- Changes to `main` branch auto-deploy to Firebase
- Test locally before pushing
- Update README if adding features
- Increment version in documentation

## Questions?
Contact: darwishomar158@gmail.com

---

We appreciate your contributions! 🌟
