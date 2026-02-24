import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { utils as XLSXUtils, write as XLSXWrite } from "xlsx";
import html2canvas from "html2canvas";
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

/**
 * ===============================
 * EXPORTAR DATOS A EXCEL (.xlsx) CON ESTILOS INSTITUCIONALES
 * ===============================
 */
export const exportToExcel = async (data, fileName = "export", sheetName = "Datos") => {
  try {
    if (!Array.isArray(data) || data.length === 0) {
      alert("No hay datos para exportar");
      return;
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet(sheetName);

    // 1. Definir columnas y encabezados
    const columns = Object.keys(data[0]).map(key => ({
      header: key.toUpperCase(),
      key: key,
      width: 20
    }));
    worksheet.columns = columns;

    // 2. Añadir datos
    worksheet.addRows(data);

    // 3. ESTILOS AL ENCABEZADO (fila 1)
    const headerRow = worksheet.getRow(1);
    headerRow.height = 25;
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: '5A0C28' } // vino institucional
      };
      cell.font = {
        color: { argb: 'FFFFFF' },
        bold: true,
        size: 12,
        name: 'Arial'
      };
      cell.alignment = { vertical: 'middle', horizontal: 'center' };
      cell.border = {
        top: { style: 'thin', color: { argb: 'D4AF37' } },
        bottom: { style: 'thin', color: { argb: 'D4AF37' } },
        left: { style: 'thin', color: { argb: 'D4AF37' } },
        right: { style: 'thin', color: { argb: 'D4AF37' } }
      };
    });

    // 4. Estilos a las filas de datos (alternadas y bordes)
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) {
        // Color de fondo alternado (gris muy claro)
        if (rowNumber % 2 === 0) {
          row.eachCell((cell) => {
            cell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FAFAFA' }
            };
          });
        }
        row.eachCell((cell) => {
          cell.alignment = { vertical: 'middle', horizontal: 'left' };
          cell.border = {
            top: { style: 'thin', color: { argb: 'E0E0E0' } },
            left: { style: 'thin', color: { argb: 'E0E0E0' } },
            bottom: { style: 'thin', color: { argb: 'E0E0E0' } },
            right: { style: 'thin', color: { argb: 'E0E0E0' } }
          };
          cell.font = { size: 10, name: 'Arial' };
        });
      }
    });

    // Ajustar ancho de columnas automáticamente
    worksheet.columns.forEach(column => {
      let maxLength = 0;
      column.eachCell({ includeEmpty: true }, (cell) => {
        const cellValue = cell.value ? cell.value.toString() : '';
        maxLength = Math.max(maxLength, cellValue.length);
      });
      column.width = Math.min(50, Math.max(15, maxLength + 2));
    });

    // 5. Generar y descargar
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `${fileName}.xlsx`);

  } catch (error) {
    console.error("❌ Error al exportar a Excel:", error);
    alert("Error al exportar a Excel");
  }
};

/**
 * ===============================
 * EXPORTAR DATOS A PDF CON ESTILOS INSTITUCIONALES
 * ===============================
 */
export const exportToPDF = (data, fileName = "export", title = "Reporte") => {
  try {
    if (!Array.isArray(data) || data.length === 0) {
      alert("No hay datos para exportar");
      return;
    }

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    let yPosition = 20;

    // Título principal
    pdf.setFontSize(18);
    pdf.setTextColor(90, 12, 40); // vino
    pdf.setFont("helvetica", "bold");
    pdf.text(title, pageWidth / 2, yPosition, { align: "center" });
    yPosition += 8;

    // Fecha de generación
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100); // gris
    pdf.setFont("helvetica", "normal");
    pdf.text(
      `Generado: ${new Date().toLocaleDateString("es-MX")}`,
      pageWidth / 2,
      yPosition,
      { align: "center" }
    );
    yPosition += 6;

    // Línea decorativa (dorada)
    pdf.setDrawColor(212, 175, 55);
    pdf.setLineWidth(0.5);
    pdf.line(20, yPosition - 2, pageWidth - 20, yPosition - 2);
    yPosition += 4;

    const columns = Object.keys(data[0]);
    const rows = data.map((item) =>
      columns.map((col) => (item[col] === null || item[col] === undefined ? "" : String(item[col])))
    );

    // Tabla con estilos
    autoTable(pdf, {
      head: [columns],
      body: rows,
      startY: yPosition,
      theme: "grid",
      styles: {
        fontSize: 8,
        cellPadding: 3,
        lineColor: [200, 200, 200],
        lineWidth: 0.1,
      },
      headStyles: {
        fillColor: [90, 12, 40], // vino
        textColor: 255,
        fontStyle: "bold",
        halign: "center",
        valign: "middle",
      },
      bodyStyles: {
        textColor: [50, 50, 50],
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245], // gris muy claro
      },
      margin: { left: 10, right: 10 },
    });

    // Pie de página (opcional)
    const pageCount = pdf.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      pdf.setPage(i);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(
        `Red Educativa México - Página ${i} de ${pageCount}`,
        pageWidth - 20,
        pdf.internal.pageSize.getHeight() - 10,
        { align: "right" }
      );
    }

    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error("❌ Error al exportar a PDF:", error);
    alert("Error al exportar a PDF");
  }
};

/**
 * ===============================
 * EXPORTAR TABLA HTML A PDF
 * ===============================
 */
export const exportTableToPDF = async (tableId, fileName = "tabla", title = "Reporte") => {
  try {
    const element = document.getElementById(tableId);
    if (!element) {
      alert("Tabla no encontrada");
      return;
    }

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();

    pdf.setFontSize(18);
    pdf.setTextColor(90, 12, 40);
    pdf.setFont("helvetica", "bold");
    pdf.text(title, pageWidth / 2, 15, { align: "center" });

    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text(
      `Generado: ${new Date().toLocaleDateString("es-MX")}`,
      pageWidth / 2,
      22,
      { align: "center" }
    );

    const imgHeight = (canvas.height * (pageWidth - 20)) / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 30, pageWidth - 20, imgHeight);

    pdf.save(`${fileName}.pdf`);
  } catch (error) {
    console.error("❌ Error al exportar tabla a PDF:", error);
    alert("Error al exportar tabla a PDF");
  }
};

/**
 * ===============================
 * EXPORTAR TABLA HTML A EXCEL
 * ===============================
 */
export const exportTableToExcel = (tableId, fileName = "tabla") => {
  try {
    const element = document.getElementById(tableId);
    if (!element) {
      alert("Tabla no encontrada");
      return;
    }

    const ws = XLSXUtils.table_to_sheet(element);
    const wb = XLSXUtils.book_new();
    XLSXUtils.book_append_sheet(wb, ws, "Datos");

    const wbout = XLSXWrite(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([new Uint8Array(wbout)], {
      type: "application/octet-stream",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${fileName}.xlsx`;
    link.click();

    URL.revokeObjectURL(link.href);
  } catch (error) {
    console.error("❌ Error al exportar tabla a Excel:", error);
    alert("Error al exportar tabla a Excel");
  }
};

/**
 * ===============================
 * FORMATEAR DATOS PARA EXPORTAR
 * ===============================
 */
export const formatDataForExport = (data, excludeColumns = []) => {
  if (!Array.isArray(data)) return [];

  return data.map((item) => {
    const formatted = {};
    Object.keys(item).forEach((key) => {
      if (!excludeColumns.includes(key)) {
        formatted[key] = item[key];
      }
    });
    return formatted;
  });
};