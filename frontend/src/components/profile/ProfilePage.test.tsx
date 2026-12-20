import { render, screen, fireEvent, act } from '@testing-library/react';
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

  it('completeness increases when name is filled', async () => {
    const { container } = render(<ProfilePage />);
    const nameInput = container.querySelector('input[name="name"]');
    expect(nameInput).toBeInTheDocument();
    await act(async () => {
      fireEvent.input(nameInput, { target: { value: 'Alan Vo' } });
    });
    
    // After filling name, completeness should be 15% (name weight is 15 out of 100 total)
    const percentSpans = screen.getAllByText(/15%/);
    expect(percentSpans.length).toBeGreaterThan(0);
  });

  it('completeness increases when all basic fields filled', async () => {
    const { container } = render(<ProfilePage />);
    
    // Fill name
    const nameInput = container.querySelector('input[name="name"]');
    expect(nameInput).toBeInTheDocument();
    await act(async () => {
      fireEvent.input(nameInput, { target: { value: 'Alan Vo' } });
    });
    
    // Fill role
    const roleInput = container.querySelector('input[name="current_role"]');
    expect(roleInput).toBeInTheDocument();
    await act(async () => {
      fireEvent.input(roleInput, { target: { value: 'Software Engineer' } });
    });
    
    // Fill location
    const locationInput = container.querySelector('input[name="location"]');
    expect(locationInput).toBeInTheDocument();
    await act(async () => {
      fireEvent.input(locationInput, { target: { value: 'San Francisco, CA' } });
    });
    
    // Name(15) + Role(10) + Location(10) = 35%
    const percentSpans = screen.getAllByText(/35%/);
    expect(percentSpans.length).toBeGreaterThan(0);
  });
});
