type LabeledOption = {
  value: string;
  label?: string;
};

export type Option = LabeledOption | string;
export type OptionKey = "label" | "value";
