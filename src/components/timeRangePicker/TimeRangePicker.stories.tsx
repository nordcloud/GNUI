import {
  ComponentProps,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { addDays, getDaysInMonth, previousMonday } from "date-fns";
import { Spacer } from "../spacer";
import { getDefaultInitTimeRange } from "./components/utils";
import { TimeRangePicker } from "./TimeRangePicker";

type TimeRangePickerProps = ComponentProps<typeof TimeRangePicker>;

const meta: Meta<typeof TimeRangePicker> = {
  title: "Forms/TimeRangePicker",
  component: TimeRangePicker,
  argTypes: {
    dateFormat: {
      description:
        "date-fns format of displayed days, e.g. `dd MMM`, `dd MMM yyyy`, `MM/dd`. Empty = uses browser's locale.",
      control: "text",
    },
  },
};

export default meta;

type TimeRangeValue = {
  start: Date | number;
  end: Date | number;
};

function TimerangepickerOfDaysComponent({
  dateFormat,
}: Pick<TimeRangePickerProps, "dateFormat">) {
  const initValue = {
    start: new Date(),
    end: new Date(),
  };

  const [value, setValue] = useState<TimeRangeValue>(initValue);

  return (
    <>
      <TimeRangePicker
        type="Days"
        initTimeRange={initValue}
        dateFormat={dateFormat || undefined}
        onChange={(newValue) => setValue(newValue)}
      />
      <Spacer height="20rem" />
      <div id="result-days">Current Value:{JSON.stringify(value)}</div>
    </>
  );
}

export const TimerangepickerOfDays: StoryObj<typeof TimeRangePicker> = {
  render: (args) => (
    <TimerangepickerOfDaysComponent dateFormat={args.dateFormat} />
  ),
  name: "timerangepicker of days",
};

function TimerangepickerOfHoursComponent({
  dateFormat,
}: Pick<TimeRangePickerProps, "dateFormat">) {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);

  return (
    <>
      <TimeRangePicker
        initTimeRange={initValue}
        dateFormat={dateFormat || undefined}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours">Current Value:{JSON.stringify(value)}</div>
    </>
  );
}

export const TimerangepickerOfHours: StoryObj<typeof TimeRangePicker> = {
  render: (args) => (
    <TimerangepickerOfHoursComponent dateFormat={args.dateFormat} />
  ),
  name: "timerangepicker of hours ",
};

function TimerangepickerOfHoursWithCustomInitComponent() {
  const initValue = {
    start: new Date(new Date().setHours(17, 0, 0, 0)),
    end: new Date(new Date().setHours(18, 0, 0, 0)),
  };
  const [value, setValue] = useState<TimeRangeValue>(initValue);

  return (
    <>
      <TimeRangePicker initTimeRange={initValue} onChange={setValue} />
      <Spacer height="20rem" />
      <div id="result-hours-custom-init">
        Current Value:{JSON.stringify(value)}
      </div>
    </>
  );
}

function TimerangepickerOfHoursWithDateFormatComponent({
  dateFormat,
}: Pick<TimeRangePickerProps, "dateFormat">) {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);

  return (
    <>
      <TimeRangePicker
        initTimeRange={initValue}
        dateFormat={dateFormat || undefined}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours-date-format">
        Current Value:{JSON.stringify(value)}
      </div>
    </>
  );
}

export const TimerangepickerOfHoursWithDateFormat: StoryObj<
  typeof TimeRangePicker
> = {
  args: { dateFormat: "dd MMM yyyy" },
  render: (args) => (
    <TimerangepickerOfHoursWithDateFormatComponent
      dateFormat={args.dateFormat}
    />
  ),
  name: "timerangepicker of hours with custom date format",
};

export const TimerangepickerOfHoursWithCustomInit: StoryObj<
  typeof TimeRangePicker
> = {
  render: () => <TimerangepickerOfHoursWithCustomInitComponent />,
  name: "timerangepicker of hours with custom init",
};

function TimerangepickerOfHoursWithKeepSelectedWeekdayComponent() {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);

  return (
    <>
      <TimeRangePicker
        keepSelectedWeekday
        initTimeRange={initValue}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours">Current Value:{JSON.stringify(value)}</div>
    </>
  );
}

export const TimerangepickerOfHoursWithKeepSelectedWeekday: StoryObj<
  typeof TimeRangePicker
> = {
  render: () => <TimerangepickerOfHoursWithKeepSelectedWeekdayComponent />,
  name: "timerangepicker of hours with preserved day",
};

function TimerangepickerOfHoursWithHistogramComponent() {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);
  const monday = previousMonday(new Date());

  return (
    <>
      <TimeRangePicker
        initTimeRange={initValue}
        weekCounts={[
          {
            date: monday,
            counts: [1, 2, 3, 4],
          },
          {
            date: addDays(monday, 1),
            counts: [0, 2, 3, 4],
          },
          {
            date: addDays(monday, 2),
            counts: [1, 0, 3, 4],
          },
          {
            date: addDays(monday, 3),
            counts: [1, 2, 0, 4],
          },
          {
            date: addDays(monday, 4),
            counts: [1, 2, 3, 0],
          },
          {
            date: addDays(monday, 5),
            counts: [0, 0, 0, 0],
          },
          {
            date: addDays(monday, 6),
            counts: [0, 0, 0, 0],
          },
        ]}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours-with-histogram">
        Current Value:{JSON.stringify(value)}
      </div>
    </>
  );
}

export const TimerangepickerOfHoursWithHistogram: StoryObj<
  typeof TimeRangePicker
> = {
  render: () => <TimerangepickerOfHoursWithHistogramComponent />,
  name: "timerangepicker of hours with histogram",
};

function TimerangepickerOfHoursWithActivityDotsComponent() {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);
  const selected = new Date(initValue.start);
  const daysWithActivity = [5, 12, 19, selected.getDate(), 24].map(
    (day) => new Date(selected.getFullYear(), selected.getMonth(), day)
  );

  return (
    <>
      <TimeRangePicker
        initTimeRange={initValue}
        daysWithActivity={daysWithActivity}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours-with-activity">
        Current Value:{JSON.stringify(value)}
      </div>
    </>
  );
}

export const TimerangepickerOfHoursWithActivityDots: StoryObj<
  typeof TimeRangePicker
> = {
  render: () => <TimerangepickerOfHoursWithActivityDotsComponent />,
  name: "timerangepicker of hours with activity dots",
};

// Simulates loading activity days from an API, with a random delay per month.
const monthKey = (month: Date) => `${month.getFullYear()}-${month.getMonth()}`;

const MIN_LOAD_DELAY_MS = 300;
const MAX_LOAD_DELAY_MS = 2000;
const ACTIVE_DAY_PROBABILITY = 0.4;

const mockFetchActivityDays = (month: Date): Promise<Date[]> =>
  new Promise((resolve) => {
    const delay =
      MIN_LOAD_DELAY_MS +
      Math.random() * (MAX_LOAD_DELAY_MS - MIN_LOAD_DELAY_MS);
    setTimeout(() => {
      const days = Array.from(
        { length: getDaysInMonth(month) },
        (_, index) => index + 1
      )
        .filter(() => Math.random() < ACTIVE_DAY_PROBABILITY)
        .map((day) => new Date(month.getFullYear(), month.getMonth(), day));
      resolve(days);
    }, delay);
  });

function TimerangepickerOfHoursWithLazilyLoadedActivityDotsComponent() {
  const initValue = getDefaultInitTimeRange();
  const [value, setValue] = useState<TimeRangeValue>(initValue);
  const [activityByMonth, setActivityByMonth] = useState<
    Record<string, Date[]>
  >({});
  const [loadingMonths, setLoadingMonths] = useState<string[]>([]);
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(initValue.start)
  );
  const requested = useRef(new Set<string>());

  const loadMonth = useCallback((month: Date) => {
    const key = monthKey(month);
    if (requested.current.has(key)) {
      return;
    }
    requested.current.add(key);
    setLoadingMonths((prev) => [...prev, key]);
    void mockFetchActivityDays(month).then((days) => {
      setActivityByMonth((prev) => ({ ...prev, [key]: days }));
      setLoadingMonths((prev) => prev.filter((item) => item !== key));
    });
  }, []);

  const showMonth = useCallback(
    (month: Date) => {
      setVisibleMonth(month);
      loadMonth(month);
    },
    [loadMonth]
  );

  // Optional warm-up: onMonthChange fires when the calendar opens or navigates,
  // loading here makes the first open instant
  useEffect(() => {
    showMonth(new Date(initValue.start));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const daysWithActivity = Object.values(activityByMonth).flat();

  return (
    <>
      <TimeRangePicker
        initTimeRange={initValue}
        daysWithActivity={daysWithActivity}
        daysWithActivityLoading={loadingMonths.includes(monthKey(visibleMonth))}
        onMonthChange={showMonth}
        onChange={setValue}
      />
      <Spacer height="20rem" />
      <div id="result-hours-with-lazily-loaded-activity">
        Current Value:{JSON.stringify(value)}
      </div>
      <div>Visible month: {monthKey(visibleMonth)}</div>
      <div>Loading months: {loadingMonths.join(", ") || "none"}</div>
      <div>Loaded months: {Object.keys(activityByMonth).join(", ")}</div>
    </>
  );
}

export const TimerangepickerOfHoursWithLazilyLoadedActivityDots: StoryObj<
  typeof TimeRangePicker
> = {
  render: () => <TimerangepickerOfHoursWithLazilyLoadedActivityDotsComponent />,
  name: "timerangepicker of hours with lazily loaded activity dots",
};
