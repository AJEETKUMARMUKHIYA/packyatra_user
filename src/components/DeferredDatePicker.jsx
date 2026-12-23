import React, { useEffect, useRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { isWeekendDate, isMonthEndDate } from "../utils/datePricing";

const getCalendarDayClassName = (date) => {
  const weekend = isWeekendDate(date);
  const monthEnd = isMonthEndDate(date);
  if (weekend && monthEnd) return "py-day-surge-both";
  if (monthEnd) return "py-day-surge-monthend";
  if (weekend) return "py-day-surge-weekend";
  return "";
};

const renderCalendarDayContents = (dayOfMonth, date) => {
  const weekend = isWeekendDate(date);
  const monthEnd = isMonthEndDate(date);
  const pct = (weekend ? 10 : 0) + (monthEnd ? 15 : 0);
  return (
    <span className="py-dp-day-inner">
      <span>{dayOfMonth}</span>
      {pct > 0 && <span className="py-dp-day-tag">+{pct}%</span>}
    </span>
  );
};

const DeferredDatePicker = ({
  id = "quote-move-date",
  name = "shiftingDate",
  selected,
  onChange,
  placeholderText = "DD-MM-YYYY",
  className = "date-input",
  minDate,
  startOpen = false,
}) => {
  const pickerRef = useRef(null);

  useEffect(() => {
    if (startOpen && pickerRef.current && typeof pickerRef.current.setOpen === "function") {
      pickerRef.current.setOpen(true);
    }
  }, [startOpen]);

  return (
    <DatePicker
      ref={pickerRef}
      id={id}
      name={name}
      selected={selected}
      onChange={onChange}
      dateFormat="dd-MM-yyyy"
      placeholderText={placeholderText}
      className={className}
      showIcon={false}
      minDate={minDate || new Date()}
      dayClassName={getCalendarDayClassName}
      renderDayContents={renderCalendarDayContents}
    >
      <div className="py-dp-legend">
        <span><i className="dot weekend" />Sat/Sun +10%</span>
        <span><i className="dot monthend" />28th–2nd +15%</span>
      </div>
    </DatePicker>
  );
};

export default DeferredDatePicker;
