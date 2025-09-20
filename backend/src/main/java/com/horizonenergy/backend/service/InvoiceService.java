package com.horizonenergy.backend.service;

import com.horizonenergy.backend.model.Order;
import com.horizonenergy.backend.model.OrderItem;
import com.horizonenergy.backend.model.User;
import com.itextpdf.html2pdf.HtmlConverter;
import com.itextpdf.kernel.pdf.PdfWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class InvoiceService {

    @Autowired
    private OrderService orderService;

    public byte[] generateInvoicePdf(Long orderId) throws Exception {
        Order order = orderService.getOrderById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));

        String htmlContent = generateInvoiceHtml(order);
        
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        PdfWriter writer = new PdfWriter(outputStream);
        
        HtmlConverter.convertToPdf(htmlContent, writer);
        
        writer.close();
        return outputStream.toByteArray();
    }

    private String generateInvoiceHtml(Order order) {
        User user = order.getUser();
        List<OrderItem> orderItems = order.getOrderItems();
        
        BigDecimal subtotal = orderItems.stream()
                .map(item -> item.getPrice().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        BigDecimal shippingCost = order.getShippingCost() != null ? order.getShippingCost() : BigDecimal.ZERO;
        BigDecimal total = order.getTotalAmount();

        String currentDate = LocalDateTime.now().format(DateTimeFormatter.ofPattern("MMMM dd, yyyy"));
        String orderDate = order.getCreatedAt().format(DateTimeFormatter.ofPattern("MMMM dd, yyyy"));

        return String.format("""
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Invoice - %s</title>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        margin: 0;
                        padding: 20px;
                        background-color: #f8f9fa;
                        color: #333;
                    }
                    .invoice-container {
                        max-width: 800px;
                        margin: 0 auto;
                        background: white;
                        padding: 40px;
                        border-radius: 8px;
                        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    }
                    .header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 40px;
                        padding-bottom: 20px;
                        border-bottom: 3px solid #D4AF37;
                    }
                    .company-info h1 {
                        color: #1a365d;
                        margin: 0;
                        font-size: 28px;
                        font-weight: bold;
                    }
                    .company-info p {
                        margin: 5px 0;
                        color: #666;
                    }
                    .invoice-info {
                        text-align: right;
                    }
                    .invoice-info h2 {
                        color: #D4AF37;
                        margin: 0 0 10px 0;
                        font-size: 24px;
                    }
                    .invoice-info p {
                        margin: 2px 0;
                        color: #666;
                    }
                    .billing-info {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 40px;
                    }
                    .billing-section h3 {
                        color: #1a365d;
                        margin-bottom: 10px;
                        font-size: 18px;
                    }
                    .billing-section p {
                        margin: 3px 0;
                        color: #666;
                    }
                    .items-table {
                        width: 100%%;
                        border-collapse: collapse;
                        margin-bottom: 30px;
                    }
                    .items-table th {
                        background-color: #1a365d;
                        color: white;
                        padding: 15px;
                        text-align: left;
                        font-weight: bold;
                    }
                    .items-table td {
                        padding: 15px;
                        border-bottom: 1px solid #e2e8f0;
                    }
                    .items-table tr:nth-child(even) {
                        background-color: #f8f9fa;
                    }
                    .total-section {
                        text-align: right;
                        margin-top: 20px;
                    }
                    .total-row {
                        display: flex;
                        justify-content: space-between;
                        margin: 8px 0;
                        padding: 5px 0;
                    }
                    .total-row.final {
                        border-top: 2px solid #D4AF37;
                        margin-top: 15px;
                        padding-top: 15px;
                        font-weight: bold;
                        font-size: 18px;
                        color: #1a365d;
                    }
                    .footer {
                        margin-top: 40px;
                        padding-top: 20px;
                        border-top: 1px solid #e2e8f0;
                        text-align: center;
                        color: #666;
                        font-size: 14px;
                    }
                    .status-badge {
                        display: inline-block;
                        padding: 4px 12px;
                        border-radius: 20px;
                        font-size: 12px;
                        font-weight: bold;
                        text-transform: uppercase;
                    }
                    .status-pending { background-color: #fef3c7; color: #92400e; }
                    .status-confirmed { background-color: #dbeafe; color: #1e40af; }
                    .status-shipped { background-color: #d1fae5; color: #065f46; }
                    .status-delivered { background-color: #dcfce7; color: #166534; }
                </style>
            </head>
            <body>
                <div class="invoice-container">
                    <div class="header">
                        <div class="company-info">
                            <h1>HORIZOP ENERGY</h1>
                            <p>123 Solar Street, Green City</p>
                            <p>Phone: +1 (555) 123-4567</p>
                            <p>Email: info@horizopenergy.com</p>
                        </div>
                        <div class="invoice-info">
                            <h2>INVOICE</h2>
                            <p><strong>Invoice #:</strong> %s</p>
                            <p><strong>Date:</strong> %s</p>
                            <p><strong>Order Date:</strong> %s</p>
                        </div>
                    </div>

                    <div class="billing-info">
                        <div class="billing-section">
                            <h3>Bill To:</h3>
                            <p><strong>%s %s</strong></p>
                            <p>%s</p>
                            <p>%s, %s %s</p>
                            <p>%s</p>
                            <p>Email: %s</p>
                        </div>
                        <div class="billing-section">
                            <h3>Order Status:</h3>
                            <p><span class="status-badge status-%s">%s</span></p>
                            <p><strong>Payment Method:</strong> %s</p>
                            <p><strong>Payment Status:</strong> %s</p>
                        </div>
                    </div>

                    <table class="items-table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Description</th>
                                <th>Quantity</th>
                                <th>Unit Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            %s
                        </tbody>
                    </table>

                    <div class="total-section">
                        <div class="total-row">
                            <span>Subtotal:</span>
                            <span>$%.2f</span>
                        </div>
                        <div class="total-row">
                            <span>Shipping (%s):</span>
                            <span>$%.2f</span>
                        </div>
                        <div class="total-row final">
                            <span>Total:</span>
                            <span>$%.2f</span>
                        </div>
                    </div>

                    <div class="footer">
                        <p>Thank you for choosing HORIZOP ENERGY!</p>
                        <p>For questions about this invoice, please contact us at info@horizopenergy.com</p>
                        <p>Generated on %s</p>
                    </div>
                </div>
            </body>
            </html>
            """,
            order.getOrderNumber(),
            order.getOrderNumber(),
            currentDate,
            orderDate,
            user.getFirstName(),
            user.getLastName(),
            order.getShippingAddress(),
            order.getShippingCity(),
            order.getShippingState(),
            order.getShippingZipCode(),
            order.getShippingCountry(),
            user.getEmail(),
            order.getStatus().toString().toLowerCase(),
            order.getStatus().toString(),
            order.getPaymentMethod(),
            order.getPaymentStatus(),
            generateOrderItemsHtml(orderItems),
            order.getShippingType().toString(),
            subtotal,
            shippingCost,
            total,
            currentDate
        );
    }

    private String generateOrderItemsHtml(List<OrderItem> orderItems) {
        StringBuilder itemsHtml = new StringBuilder();
        
        for (OrderItem item : orderItems) {
            BigDecimal itemTotal = item.getPrice().multiply(new BigDecimal(item.getQuantity()));
            itemsHtml.append(String.format("""
                <tr>
                    <td>%s</td>
                    <td>%s</td>
                    <td>%d</td>
                    <td>$%.2f</td>
                    <td>$%.2f</td>
                </tr>
                """,
                item.getProduct().getName(),
                item.getProduct().getDescription(),
                item.getQuantity(),
                item.getPrice(),
                itemTotal
            ));
        }
        
        return itemsHtml.toString();
    }
}
