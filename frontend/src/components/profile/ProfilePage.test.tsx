import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect } from 'vitest';
import { ProfilePage } from './ProfilePage';

describe('ProfilePage', () => {
  it('renders without crashing', () => {
    const { container } = render(<ProfilePage />);
    const h1 = container.querySelector('h1');
    expect(h1).toBeInTheDocument();
    expect(h1?.textContent).toContain('Candidate Profile');
  });

  it('shows 0% completeness initially', () => {
    render(<ProfilePage />);
    const percentSpans = screen.getAllByText(/0%/);
    expect(percentSpans.length).toBeGreaterThan(0);
    // The completeness percentage should be inside an h2
    const h2WithPercent = percentSpans.find(s => s.closest('h2'));
    expect(h2WithPercent).toBeInTheDocument();
  });

  it('shows profile form elements exist', () => {
    render(<ProfilePage />);
    
    // Form labels and inputs exist in the DOM
    const pageContent = document.body.innerHTML;
    expect(pageContent).toContain('Candidate Profile');
    expect(pageContent).toContain('Name');
    expect(pageContent).toContain('Current Role');
    expect(pageContent).toContain('Location');
    expect(pageContent).toContain('Skills');
    expect(pageContent).toContain('Experience');
    expect(pageContent).toContain('Education');
    expect(pageContent).toContain('Contacts');
    expect(pageContent).toContain('Screening');
    expect(pageContent).toContain('Settings');
  });

  it('completeness increases when name is filled', () => {
    render(<ProfilePage />);
    // Use container-scoped query - find the name input by its label text within the profile section
    const { container } = render(<ProfilePage />);
    const nameLabel = container.querySelector('label');
    expect(nameLabel).toBeInTheDocument();
    const nameInput = nameLabel?.querySelector('input');
    if (nameInput) {
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      nameInput.value = 'Alan Vo';
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    
    const percentSpans = screen.getAllByText(/15%/);
    expect(percentSpans.length).toBeGreaterThan(0);
  });

  it('completeness increases when role is filled', () => {
    render(<ProfilePage />);
    const { container } = render(<ProfilePage />);
    const roleLabels = container.querySelectorAll('label');
    let roleInputFound = false;
    for (const label of roleLabels) {
      if (label.textContent.includes('Current Role') || label.textContent.includes('Role')) {
        const input = label.querySelector('input');
        if (input) {
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.value = 'Software Engineer';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          roleInputFound = true;
          break;
        }
      }
    }
    expect(roleInputFound).toBeTruthy();
    
    const percentSpans = screen.getAllByText(/25%/);
    expect(percentSpans.length).toBeGreaterThan(0);
  });

  it('completeness reaches higher percentage with more fields filled', () => {
    render(<ProfilePage />);
    const { container } = render(<ProfilePage />);
    
    // Fill name
    const nameLabel = container.querySelector('label');
    const nameInput = nameLabel?.querySelector('input');
    if (nameInput) {
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
      nameInput.value = 'Alan Vo';
      nameInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    
    // Fill role
    const roleLabels = container.querySelectorAll('label');
    for (const label of roleLabels) {
      if (label.textContent.includes('Current Role') || label.textContent.includes('Role')) {
        const input = label.querySelector('input');
        if (input) {
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.value = 'Software Engineer';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          break;
        }
      }
    }
    
    // Fill location
    const locationLabels = container.querySelectorAll('label');
    for (const label of locationLabels) {
      if (label.textContent.includes('Location')) {
        const input = label.querySelector('input');
        if (input) {
          input.dispatchEvent(new Event('input', { bubbles: true }));
          input.value = 'San Francisco, CA';
          input.dispatchEvent(new Event('input', { bubbles: true }));
          break;
        }
      }
    }
    
    const percentSpans = screen.getAllByText(/40%|50%|60%|70%|80%|100%/);
    expect(percentSpans.length).toBeGreaterThan(0);
  });
});
