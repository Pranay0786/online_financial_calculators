export function buildContentSections(calculator) {
  const education = calculator.education;

  return [
    ["What is this calculator?", education.what],
    ["Why should someone use it?", education.why],
    ["How does it work?", education.how],
    ["Formula explained simply", education.formula],
    ["Step-by-step example", education.stepExample],
    ["Real-life use case", education.useCase],
    ["Things to remember", education.notes],
  ];
}
