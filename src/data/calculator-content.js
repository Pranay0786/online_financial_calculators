export function buildContentSections(calculator) {
  const education = calculator.education;

  return [
    [`What is the ${calculator.title}?`, education.what],
    [`Why use this ${calculator.title.toLowerCase()}?`, education.why],
    ["How it works", education.how],
    ["Step-by-step use", education.stepExample],
    ["Real-life use case", education.useCase],
    ["Limitations to remember", education.notes],
  ];
}
