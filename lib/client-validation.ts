export function todayDateInput(): string {
  return new Date().toISOString().slice(0, 10);
}

export function validateClientAmount(amount: number): string | null {
  if (!Number.isFinite(amount) || amount < 0.01) {
    return "Invoice amount must be at least 0.01.";
  }
  return null;
}

export function validateDueDate(dueDate: string): string | null {
  if (!dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
    return "Please enter a valid due date.";
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${dueDate}T00:00:00`);
  if (Number.isNaN(due.getTime())) {
    return "Please enter a valid due date.";
  }
  if (due < today) {
    return "Due date cannot be in the past.";
  }
  return null;
}
