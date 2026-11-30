// src/components/MovingPriceCalendar.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Stack,
  Chip,
  Tooltip
} from "@mui/material";
import { ChevronLeft, ChevronRight, CalendarMonth } from "@mui/icons-material";
import {
  buildMonthCalendarCells,
  getDatePricingAdjustment,
  isSameLocalDate,
  parseDateSafely,
  toLocalDateKey
} from "../utils/datePricing";

const WEEKDAY_HEADERS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const MovingPriceCalendar = ({
  basePrice = 0,
  selectedDate,
  onSelectDate,
  priceLoading = false
}) => {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const parsedSelected = useMemo(
    () => parseDateSafely(selectedDate) || today,
    [selectedDate, today]
  );

  const [viewYear, setViewYear] = useState(parsedSelected.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsedSelected.getMonth());

  // Sync displayed month when an external selectedDate changes month
  useEffect(() => {
    setViewYear(parsedSelected.getFullYear());
    setViewMonth(parsedSelected.getMonth());
  }, [parsedSelected.getFullYear(), parsedSelected.getMonth()]);

  const cells = useMemo(
    () => buildMonthCalendarCells(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
      }),
    [viewYear, viewMonth]
  );

  const isPrevDisabled =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth());

  const handlePrevMonth = () => {
    if (isPrevDisabled) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <Box
      sx={{
        mb: 2.5,
        p: { xs: 1.5, sm: 2 },
        borderRadius: 3,
        bgcolor: "#ffffff",
        border: "1.5px solid",
        borderColor: "grey.200"
      }}
    >
      {/* Header & Month Navigation */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        justifyContent="space-between"
        spacing={1.25}
        sx={{ mb: 1.5 }}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <CalendarMonth sx={{ fontSize: 20, color: "primary.main" }} />
          <Box>
            <Typography fontSize="13.5px" fontWeight={800} color="text.primary">
              Whole-Month Date & Price Calendar
            </Typography>
            <Typography fontSize="11.5px" color="text.secondary">
              Select a moving date below to view & lock the final price
            </Typography>
          </Box>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={0.5}
          sx={{
            bgcolor: "grey.50",
            borderRadius: 2,
            px: 0.75,
            py: 0.25,
            border: "1px solid",
            borderColor: "grey.200"
          }}
        >
          <IconButton
            size="small"
            onClick={handlePrevMonth}
            disabled={isPrevDisabled}
            aria-label="Previous month"
          >
            <ChevronLeft fontSize="small" />
          </IconButton>
          <Typography
            fontSize="12.5px"
            fontWeight={800}
            color="text.primary"
            sx={{ minWidth: 112, textAlign: "center" }}
          >
            {monthLabel}
          </Typography>
          <IconButton
            size="small"
            onClick={handleNextMonth}
            aria-label="Next month"
          >
            <ChevronRight fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      {/* Surge Pricing Legend */}
      <Stack
        direction="row"
        flexWrap="wrap"
        gap={0.75}
        sx={{ mb: 1.5 }}
      >
        <Chip
          size="small"
          label="Weekday: Base Rate"
          sx={{
            height: 22,
            fontSize: "10.5px",
            fontWeight: 700,
            bgcolor: "rgba(22, 163, 74, 0.08)",
            color: "#15803d"
          }}
        />
        <Chip
          size="small"
          label="Sat & Sun: +10%"
          sx={{
            height: 22,
            fontSize: "10.5px",
            fontWeight: 700,
            bgcolor: "rgba(217, 119, 6, 0.1)",
            color: "#b45309"
          }}
        />
        <Chip
          size="small"
          label="Month-End (28th–2nd): +15%"
          sx={{
            height: 22,
            fontSize: "10.5px",
            fontWeight: 700,
            bgcolor: "rgba(225, 29, 72, 0.1)",
            color: "#be123c"
          }}
        />
        <Chip
          size="small"
          label="Sat/Sun + 28th–2nd: +25%"
          sx={{
            height: 22,
            fontSize: "10.5px",
            fontWeight: 700,
            bgcolor: "rgba(147, 51, 234, 0.1)",
            color: "#7e22ce"
          }}
        />
      </Stack>

      {/* Weekday Column Headers */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          gap: { xs: 0.5, sm: 0.75 },
          mb: 0.75
        }}
      >
        {WEEKDAY_HEADERS.map((label, idx) => {
          const isWeekendCol = idx === 0 || idx === 6;
          return (
            <Box
              key={label}
              sx={{
                textAlign: "center",
                py: 0.4,
                fontSize: "11px",
                fontWeight: 800,
                color: isWeekendCol ? "#b45309" : "text.secondary",
                textTransform: "uppercase",
                letterSpacing: "0.03em"
              }}
            >
              {label}
            </Box>
          );
        })}
      </Box>

      {/* Full Month Day Cells */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
          gap: { xs: 0.5, sm: 0.75 }
        }}
      >
        {cells.map((cellDate, idx) => {
          if (!cellDate) {
            return <Box key={`empty-${idx}`} sx={{ minHeight: { xs: 52, sm: 60 } }} />;
          }

          const isPast = cellDate < today;
          const isSelected = isSameLocalDate(cellDate, parsedSelected);
          const pricing = getDatePricingAdjustment(basePrice, cellDate);
          const { isWeekend, isMonthEnd, totalPercent, finalPrice } = pricing;

          let bgColor = "#ffffff";
          let borderColor = "#e2e8f0";
          let badgeColor = "#15803d";
          let badgeBg = "rgba(22, 163, 74, 0.08)";

          if (isWeekend && isMonthEnd) {
            bgColor = "rgba(147, 51, 234, 0.04)";
            borderColor = "rgba(147, 51, 234, 0.28)";
            badgeColor = "#7e22ce";
            badgeBg = "rgba(147, 51, 234, 0.12)";
          } else if (isMonthEnd) {
            bgColor = "rgba(225, 29, 72, 0.04)";
            borderColor = "rgba(225, 29, 72, 0.25)";
            badgeColor = "#be123c";
            badgeBg = "rgba(225, 29, 72, 0.12)";
          } else if (isWeekend) {
            bgColor = "rgba(217, 119, 6, 0.05)";
            borderColor = "rgba(217, 119, 6, 0.28)";
            badgeColor = "#b45309";
            badgeBg = "rgba(217, 119, 6, 0.12)";
          }

          if (isSelected) {
            bgColor = "#4f46e5";
            borderColor = "#4338ca";
          } else if (isPast) {
            bgColor = "#f8fafc";
            borderColor = "#f1f5f9";
          }

          const tooltipText = isPast
            ? "Past date unavailable"
            : isWeekend && isMonthEnd
            ? "Weekend (+10%) + Month-End (+15%) = +25%"
            : isMonthEnd
            ? "Month-End (28th–2nd): +15%"
            : isWeekend
            ? "Weekend (Sat/Sun): +10%"
            : "Standard Weekday Rate";

          return (
            <Tooltip key={toLocalDateKey(cellDate)} title={tooltipText} arrow placement="top">
              <Box
                component="button"
                type="button"
                disabled={isPast}
                onClick={() => onSelectDate && onSelectDate(cellDate)}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  minHeight: { xs: 54, sm: 62 },
                  p: { xs: 0.45, sm: 0.7 },
                  borderRadius: 2,
                  border: isSelected ? "2px solid" : "1px solid",
                  borderColor,
                  bgcolor: bgColor,
                  cursor: isPast ? "not-allowed" : "pointer",
                  opacity: isPast ? 0.45 : 1,
                  transition: "all 0.15s ease",
                  textAlign: "center",
                  outline: "none",
                  boxShadow: isSelected
                    ? "0 4px 12px rgba(79, 70, 229, 0.35)"
                    : "none",
                  "&:hover": !isPast
                    ? {
                        borderColor: isSelected ? "#4338ca" : "#4f46e5",
                        transform: "translateY(-1px)",
                        boxShadow: "0 3px 10px rgba(79, 70, 229, 0.15)"
                      }
                    : {}
                }}
              >
                {/* Day Number + Percentage Pill */}
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: totalPercent > 0 ? "space-between" : "center",
                    gap: 0.25
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: { xs: "11px", sm: "12.5px" },
                      fontWeight: 800,
                      color: isSelected
                        ? "#ffffff"
                        : isPast
                        ? "text.disabled"
                        : "text.primary",
                      lineHeight: 1.1
                    }}
                  >
                    {cellDate.getDate()}
                  </Typography>

                  {!isPast && totalPercent > 0 && (
                    <Box
                      component="span"
                      sx={{
                        px: { xs: 0.3, sm: 0.45 },
                        py: 0.1,
                        borderRadius: 1,
                        fontSize: { xs: "8px", sm: "9px" },
                        fontWeight: 800,
                        lineHeight: 1.1,
                        bgcolor: isSelected ? "rgba(255,255,255,0.22)" : badgeBg,
                        color: isSelected ? "#ffffff" : badgeColor
                      }}
                    >
                      +{totalPercent}%
                    </Box>
                  )}
                </Box>

                {/* Calculated Day Price */}
                <Typography
                  sx={{
                    fontSize: { xs: "9.5px", sm: "11px" },
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    color: isSelected
                      ? "#eef2ff"
                      : isPast
                      ? "text.disabled"
                      : totalPercent > 0
                      ? badgeColor
                      : "#15803d",
                    lineHeight: 1.15,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: "100%"
                  }}
                >
                  {isPast
                    ? "—"
                    : priceLoading
                    ? "..."
                    : basePrice > 0
                    ? `₹${finalPrice.toLocaleString("en-IN")}`
                    : "—"}
                </Typography>
              </Box>
            </Tooltip>
          );
        })}
      </Box>
    </Box>
  );
};

export default MovingPriceCalendar;
