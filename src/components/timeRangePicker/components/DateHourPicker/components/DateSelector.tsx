import { Matcher, isMatch } from "react-day-picker";
import { SelectButton } from "../../../../selectbutton";
import { DateOption } from "../../../types";
import { UnifiedMultipleSelect } from "../../styles";
import { DateOptionLabel } from "./DateOptionLabel";

type Props = {
  dateOptions: DateOption[];
  disabledDays: Matcher[];
  loading: boolean;
  dateFormat?: string;
  selectedDate: Date;
  onSelect: (date: Date) => void;
};

export function DateSelector({
  dateOptions,
  selectedDate,
  disabledDays,
  loading,
  dateFormat,
  onSelect,
}: Props) {
  return (
    <div className="date-options">
      <UnifiedMultipleSelect size="small">
        {dateOptions.map((dateOption) => {
          const date = new Date(dateOption.id);
          return (
            <SelectButton
              key={dateOption.id}
              name={dateOption.id}
              value={dateOption.id}
              isActive={dateOption.id === selectedDate.toDateString()}
              disabled={isMatch(date, disabledDays) || loading}
              labelText={
                <DateOptionLabel
                  dateOption={dateOption}
                  loading={loading}
                  dateFormat={dateFormat}
                />
              }
              onClick={() => onSelect(date)}
            />
          );
        })}
      </UnifiedMultipleSelect>
    </div>
  );
}
