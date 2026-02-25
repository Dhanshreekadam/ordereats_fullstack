package com.ordereats.backend.controller;

import java.util.List;

import com.ordereats.backend.entity.Order;
import com.ordereats.backend.service.OrderService;

import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173")

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order) {
        System.out.println(
                "DEBUG: Received order request for Item ID: " + order.getItemId() + ", Qty: " + order.getQuantity()
                        + " from User ID: " + order.getUserId());
        Order placedOrder = orderService.placeOrder(order);
        System.out.println(
                "DEBUG: Placed order ID: " + placedOrder.getId() + " for Vendor ID: " + placedOrder.getVendorId());
        return placedOrder;
    }

    @GetMapping("/vendor/{vendorId}")
    public List<com.ordereats.backend.dto.OrderResponse> getVendorOrders(@PathVariable Long vendorId) {
        System.out.println("DEBUG: Fetching orders for Vendor ID: " + vendorId);
        List<com.ordereats.backend.dto.OrderResponse> orders = orderService.getOrdersForVendor(vendorId);
        System.out.println("DEBUG: Found " + orders.size() + " orders for vendor " + vendorId);
        return orders;
    }

    @GetMapping("/vendor/{vendorId}/stats")
    public java.util.Map<String, Object> getVendorStats(@PathVariable Long vendorId) {
        return orderService.getVendorStats(vendorId);
    }

    @GetMapping("/user/{userId}")
    public List<com.ordereats.backend.dto.OrderResponse> getUserOrders(@PathVariable Long userId) {
        return orderService.getOrdersForUser(userId);
    }

    @PutMapping("/{orderId}/status")
    public Order updateStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {
        return orderService.updateOrderStatus(orderId, status);
    }

}
