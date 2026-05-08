import React from "react";
import {useCMS} from "@hooks/useCMS";
import { twMerge } from "tailwind-merge";

interface BenefitsComparisonProps {
  data: {
    title?: string;
    subtitle?: string;
    table_head?: {
      table_row?: Array<{
        text?: string;
        image?: {
          url: string;
          caption: string;
        };
      }>;
    };
    table_contents?: Array<{
      table_row?: Array<{
        text?: string;
        image?: {
          url: string;
        };
      }>;
    }>;
  };
}

const BenefitsComparison: React.FC<BenefitsComparisonProps> = ({ data }) => {
  const { imageUrl } = useCMS();
  // Use API data if available
  const title = data?.title;
  const subtitle = data?.subtitle;
  const tableHeaders = (data?.table_head?.table_row || []).filter(
    (header) => header?.text || header?.image
  );
  const tableRows = data?.table_contents || [];

  return (
    <section id="benefits-comparison-section" className="my-6 md:my-12 px-4 md:px-5 py-10 md:py-16">
      <div id="benefits-comparison-container" className="max-w-[1200px] mx-auto">
        <h2 id="benefits-comparison-title" className="text-primary-new text-[20px] font-bold leading-[32px] md:text-[32px] text-center  mb-3 md:mb-4">
          {data.title}
        </h2>

        <p id="benefits-comparison-subtitle" className="text-base md:text-[20px] font-medium text-gray-600 text-center mb-8 md:mb-12 px-4">
          {subtitle}
        </p>

        {/* Comparison Table Container */}
        <div id="benefits-comparison-table-wrapper" className="max-w-full mx-auto">
          <div id="benefits-comparison-table" className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.1)] overflow-hidden">
            <>
              {/* Header Row from API */}
              <div id="benefits-comparison-table-header" className="grid grid-cols-[minmax(140px,1fr)_90px_110px] md:grid-cols-3 gap-0">
                <div id="benefits-comparison-table-header-empty" className={`p-3 md:p-6 flex items-center justify-center`}>
                  <div className="text-center">
                    <div className="text-xs md:text-base font-bold  leading-tight"></div>
                  </div>
                </div>

                {tableHeaders.map((header, index) => (
                  <div
                    id={`benefits-comparison-table-header-${index}`}
                    key={index}
                    className={`flex items-center justify-center ${
                      index === 0
                        ? "bg-[#E7E7F8] "
                        : index === 1
                          ? ""
                          : "bg-white"
                    }`}
                  >
                    {!header?.image ? (
                      <div className="text-center">
                        <div id={`benefits-comparison-header-text-${index}`} className="text-xs md:text-base font-bold leading-tight">
                          {header.text}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div id={`benefits-comparison-header-image-container-${index}`} className="flex-1 p-4  flex items-center justify-center  max-w-[68px] md:max-w-[108px] md:w-[108px]">
                          <img
                            id={`benefits-comparison-header-image-${index}`}
                            loading="lazy"
                            src={imageUrl(header?.image)}
                            width={57}
                            height={26}
                            alt="Syarah"
                            className="m-auto align-middle"
                          />
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Data Rows from API */}
              {tableRows.map((row, rowIndex) => (
                <div
                  id={`benefits-comparison-table-row-${rowIndex}`}
                  key={rowIndex}
                  className="grid grid-cols-[minmax(140px,1fr)_90px_110px] md:grid-cols-3 gap-0  border-gray-100"
                >
                  {row.table_row?.map((cell, cellIndex) => (
                    <div
                      id={`benefits-comparison-table-cell-${rowIndex}-${cellIndex}`}
                      key={cellIndex}
                      className={twMerge(
                        "p-3 md:p-6 flex h-12 items-center",
                        cell.image?.url && " justify-center",
                        cellIndex === 1
                          ? "bg-[#E7E7F8]"
                          : "bg-white",
                          rowIndex !== 0  && "border-b border-solid border-[#0D0DB50D] border-[1px]"
                      )}
                    >
                      {cell.text && cellIndex === 0 ? (
                        <p id={`benefits-comparison-cell-text-${rowIndex}-${cellIndex}`} className="text-sm md:text-[17px] font-semibold text-[#383838] leading-snug">
                          {cell.text}
                        </p>
                      ) : cell.image?.url ? (
                        <img
                          id={`benefits-comparison-cell-image-${rowIndex}-${cellIndex}`}
                          loading="lazy"
                          src={imageUrl(cell.image)}
                          alt=""
                          className="w-5 h-5"
                        />
                      ) : cell.text ? (
                        <span id={`benefits-comparison-cell-value-${rowIndex}-${cellIndex}`} className="md:text-[20px] text-base text-[#383838]">
                          {cell.text}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              ))}
            </>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsComparison;
