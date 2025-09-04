# Contributing to Travellite

Thank you for your interest in contributing to Travellite! This document provides guidelines and instructions for contributing to the project.

## 🤝 How to Contribute

### Getting Started

1. **Fork the Repository**
   ```bash
   git clone https://github.com/your-username/travellite.git
   cd travellite
   npm install
   ```

2. **Set Up Development Environment**
   ```bash
   npm run dev
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🔄 Development Workflow

### Branch Naming Convention
- **Features**: `feature/search-form-validation`
- **Bug Fixes**: `fix/cart-total-calculation`
- **Documentation**: `docs/update-readme`
- **Refactoring**: `refactor/component-structure`

### Commit Message Format
We follow the Conventional Commits specification:

```
type(scope): description

[optional body]

[optional footer]
```

**Examples**:
```bash
feat(search): add location swapping functionality
fix(cart): resolve total calculation bug
docs(readme): update installation instructions
style(components): improve button hover states
```

**Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

## 📝 Pull Request Process

### Before Submitting
1. **Run Quality Checks**
   ```bash
   npm run lint
   npm run type-check
   npm run test (when available)
   ```

2. **Test Your Changes**
   - Test on multiple screen sizes
   - Verify accessibility with keyboard navigation
   - Check all affected user flows

3. **Update Documentation**
   - Update README if needed
   - Add JSDoc comments for new functions
   - Update ARCHITECTURE.md for structural changes

### Pull Request Template
Use the following template for your PR description:

```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement
- [ ] Refactoring

## Testing
- [ ] Tested on desktop
- [ ] Tested on mobile
- [ ] Tested with keyboard navigation
- [ ] Manual testing completed

## Screenshots
Include screenshots for UI changes.

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

### Review Process
1. **Automated Checks**: All CI checks must pass
2. **Peer Review**: At least one team member review required
3. **Testing Verification**: Changes tested in staging environment
4. **Approval**: Project maintainer approval before merge

## 🎨 Code Style Guidelines

### TypeScript Guidelines
- **Strict Type Checking**: Use strict TypeScript configuration
- **Interface Definitions**: Define interfaces for all data structures
- **Prop Types**: Use TypeScript interfaces for component props
- **No Any Types**: Avoid `any` type usage

### React Component Guidelines
- **Functional Components**: Use function components with hooks
- **Component Naming**: Use PascalCase for components
- **File Naming**: Match file name with component name
- **Props Interface**: Define props interface for each component

```typescript
// Good
interface ButtonProps {
  variant: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({ variant, children, onClick }: ButtonProps) {
  // Component implementation
}
```

### CSS and Styling
- **Tailwind Classes**: Use Tailwind utility classes
- **Responsive Design**: Mobile-first responsive patterns
- **Accessibility**: Include focus states and ARIA attributes
- **Consistency**: Follow the design system spacing and colors

### File Organization
- **Component Files**: One component per file
- **Index Files**: Use for barrel exports
- **Utility Functions**: Group related utilities together
- **Type Definitions**: Centralize in types/ directory

## 🐛 Reporting Issues

### Bug Reports
Use the GitHub issue template and include:
- **Environment**: Browser, device, OS
- **Steps to Reproduce**: Clear step-by-step instructions
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots**: Visual evidence if applicable

### Feature Requests
Include:
- **Problem Statement**: What problem does this solve?
- **Proposed Solution**: How should it work?
- **Alternatives Considered**: Other approaches considered
- **Implementation Notes**: Technical considerations

## 🚀 Development Environment

### Required Tools
- **Node.js**: v18 or higher
- **npm**: Latest version
- **Git**: For version control
- **VS Code**: Recommended editor with extensions:
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - TypeScript and JavaScript Language Features

### Environment Setup
1. **Clone and Install**
   ```bash
   git clone https://github.com/travellite/travellite.git
   cd travellite
   npm install
   ```

2. **Development Server**
   ```bash
   npm run dev
   ```

3. **Code Quality**
   ```bash
   npm run lint
   npm run lint:fix
   ```

## 📊 Quality Standards

### Code Quality
- **ESLint**: No linting errors
- **TypeScript**: No type errors
- **Prettier**: Consistent code formatting
- **Performance**: No unnecessary re-renders

### Design Quality
- **Responsive**: Works on all screen sizes
- **Accessible**: WCAG AA compliance
- **Consistent**: Follows design system
- **Performant**: Fast loading and interactions

### Documentation
- **Code Comments**: Document complex logic
- **Component Props**: Document all props
- **API Changes**: Update relevant documentation
- **Architecture Changes**: Update ARCHITECTURE.md

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run type-check   # Run TypeScript checks
```

## 🧪 Testing Guidelines

### Component Testing
- **Render Testing**: Verify components render without crashing
- **Props Testing**: Test different prop combinations
- **User Interaction**: Test click, input, and form events
- **Accessibility**: Test keyboard navigation and screen readers

### Integration Testing
- **User Flows**: Test complete user journeys
- **Data Flow**: Verify data passing between components
- **State Management**: Test global state updates
- **Error Handling**: Test error scenarios

### Performance Testing
- **Bundle Size**: Monitor bundle size growth
- **Render Performance**: Profile component render times
- **Memory Usage**: Check for memory leaks
- **Network Performance**: Optimize API calls

## 🌍 Internationalization

### Preparation for i18n
- **Text Externalization**: Keep text in separate files
- **Date/Time Formatting**: Use locale-aware formatting
- **Currency Display**: Support multiple currencies
- **Right-to-Left Support**: Plan for RTL languages

## 🔒 Security Guidelines

### Code Security
- **Input Validation**: Validate all user inputs
- **XSS Prevention**: Sanitize dynamic content
- **Dependencies**: Keep dependencies updated
- **Sensitive Data**: Never commit secrets or keys

### Data Privacy
- **Minimal Data Collection**: Only collect necessary data
- **Secure Transmission**: Use HTTPS for all communications
- **Local Storage**: Avoid storing sensitive data locally
- **Data Retention**: Follow data retention policies

## 📞 Getting Help

### Communication Channels
- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and ideas
- **Code Reviews**: For implementation feedback
- **Documentation**: Start with README and architecture docs

### Code Review Guidelines
- **Constructive Feedback**: Focus on code improvement
- **Explain Reasoning**: Provide context for suggestions
- **Test Changes**: Verify fixes and improvements
- **Approve Thoughtfully**: Ensure quality standards are met

## 🎯 Project Goals

### Short Term (Next 3 months)
- Comprehensive test suite implementation
- Performance optimization
- Accessibility improvements
- Documentation completion

### Medium Term (3-6 months)
- API integration preparation
- Advanced filtering and search
- User account management
- Mobile app considerations

### Long Term (6+ months)
- Real-time updates
- Multi-language support
- Advanced analytics
- Scalability improvements

Thank you for contributing to Travellite! Your efforts help make travel booking better for everyone.