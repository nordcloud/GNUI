import { ComponentProps } from "react";
import { DatesPicker, DateHourPicker } from "./components";
import { getDefaultInitTimeRange } from "./components/utils";

type Props = Omit<ComponentProps<typeof DateHourPicker>, "initTimeRange"> & {
  initTimeRange?: Interval;
  type?: "Days" | "Hours";
  keepSelectedWeekday?: boolean;
};

export function TimeRangePicker({
  initTimeRange = getDefaultInitTimeRange(),
  type = "Hours",
  weekCounts,
  countsLoading = false,
  disabledDays,
  dateFormat,
  daysWithActivity,
  daysWithActivityLoading = false,
  keepSelectedWeekday = false,
  onChange,
  onWeekChange,
  onMonthChange,
}: Props) {
  if (type === "Days") {
    return (
      <DatesPicker
        initTimeRange={initTimeRange}
        disabledDays={disabledDays}
        dateFormat={dateFormat}
        onChange={onChange}
      />
    );
  }
  return (
    <DateHourPicker
      initTimeRange={initTimeRange}
      weekCounts={weekCounts}
      countsLoading={countsLoading}
      disabledDays={disabledDays}
      dateFormat={dateFormat}
      daysWithActivity={daysWithActivity}
      daysWithActivityLoading={daysWithActivityLoading}
      keepSelectedWeekday={keepSelectedWeekday}
      onChange={onChange}
      onWeekChange={onWeekChange}
      onMonthChange={onMonthChange}
    />
  );
}
