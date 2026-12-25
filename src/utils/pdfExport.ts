import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export async function downloadElementAsPDF(
  elementOrId: HTMLElement | string,
  filename: string = 'Field_Guide.pdf'
): Promise<void> {
  const targetElement = typeof elementOrId === 'string' 
    ? document.getElementById(elementOrId) 
    : elementOrId;

  if (!targetElement) {
    console.error('Target element for PDF generation not found:', elementOrId);
    alert('Could not find the field guide content to export.');
    return;
  }

  try {
    // Render the element using html2canvas with CORS enabled and allowTaint DISABLED
    const canvas = await html2canvas(targetElement, {
      scale: 1.2, // Optimal scale to balance quality and canvas height limits
      useCORS: true,
      allowTaint: false, // Prevents tainted canvas security errors on export
      logging: false,
      backgroundColor: '#071510', // Match page dark theme canvas
      imageTimeout: 15000,
      windowWidth: 1200, // Render in desktop viewport width for clean table & card grid layout
      ignoreElements: (element) => {
        return (
          element.classList.contains('no-print') || 
          element.getAttribute('data-no-print') === 'true'
        );
      },
      onclone: (clonedDoc) => {
        // 1. Hide no-print elements explicitly
        const noPrintEls = clonedDoc.querySelectorAll('.no-print, [data-no-print="true"]');
        noPrintEls.forEach((el) => {
          (el as HTMLElement).style.display = 'none';
        });

        // 2. Ensure all motion / animated elements are fully visible and remove backdrop filters
        const allElements = clonedDoc.querySelectorAll('*');
        allElements.forEach((el) => {
          const htmlEl = el as HTMLElement;
          if (htmlEl.style) {
            const style = htmlEl.style as CSSStyleDeclaration & { webkitBackdropFilter?: string };
            if (style.backdropFilter) style.backdropFilter = 'none';
            if (style.webkitBackdropFilter) style.webkitBackdropFilter = 'none';
            if (htmlEl.style.opacity === '0') htmlEl.style.opacity = '1';
            if (htmlEl.style.visibility === 'hidden') htmlEl.style.visibility = 'visible';
          }
        });

        // 3. Replace video / YouTube iframes with printable badges
        const iframes = clonedDoc.querySelectorAll('iframe');
        iframes.forEach((iframe) => {
          const wrapper = clonedDoc.createElement('div');
          wrapper.style.padding = '20px';
          wrapper.style.margin = '16px 0';
          wrapper.style.borderRadius = '16px';
          wrapper.style.backgroundColor = '#0B1F18';
          wrapper.style.border = '1px solid rgba(52, 211, 153, 0.4)';
          wrapper.style.color = '#ffffff';
          wrapper.style.textAlign = 'center';
          wrapper.innerHTML = `
            <div style="font-size: 16px; font-weight: bold; margin-bottom: 4px; color: #34d399;">🎬 Video Demonstration Included in Online Guide</div>
            <div style="font-size: 12px; color: rgba(255, 255, 255, 0.8);">KrishiSaarthi Interactive Agricultural Video Manual</div>
          `;
          iframe.parentNode?.replaceChild(wrapper, iframe);
        });

        // 4. Normalize sticky headers
        const stickyEls = clonedDoc.querySelectorAll('.sticky, [style*="position: sticky"]');
        stickyEls.forEach((el) => {
          (el as HTMLElement).style.position = 'relative';
          (el as HTMLElement).style.top = '0';
        });
      }
    });

    // Convert canvas to image data
    const imgData = canvas.toDataURL('image/jpeg', 0.92);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210 mm
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297 mm

    const imgWidth = canvas.width;
    const imgHeight = canvas.height;

    const ratio = pdfWidth / imgWidth;
    const totalPdfImageHeight = imgHeight * ratio;

    let heightLeft = totalPdfImageHeight;
    let position = 0;

    // Add initial page
    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, totalPdfImageHeight, undefined, 'FAST');
    heightLeft -= pdfHeight;

    // Add subsequent pages for long guides
    while (heightLeft > 0) {
      position -= pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, totalPdfImageHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;
    }

    const cleanFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    pdf.save(cleanFilename);
  } catch (err) {
    console.error('Failed to generate PDF via html2canvas:', err);
    // Fallback gracefully to system print dialog
    window.print();
  }
}
