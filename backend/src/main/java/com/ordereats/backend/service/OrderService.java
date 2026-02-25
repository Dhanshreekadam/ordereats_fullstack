package com.ordereats.backend.service;

import java.util.List;
import java.util.stream.Collectors;

import com.ordereats.backend.entity.Item;
import com.ordereats.backend.entity.Order;
import com.ordereats.backend.repository.ItemRepository;
import com.ordereats.backend.repository.OrderRepository;
import com.ordereats.backend.repository.UserRepository;
import com.ordereats.backend.dto.OrderResponse;

import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ItemRepository itemRepository;
    private final UserRepository userRepository; // Added UserRepository

    public OrderService(OrderRepository orderRepository, ItemRepository itemRepository, UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
    }

    public Order placeOrder(Order order) {
        Item item = itemRepository.findById(order.getItemId())
                .orElseThrow(() -> new RuntimeException("Item not found"));

        System.out.println("DEBUG: placeOrder - Found item: " + item.getName() + " (ID: " + item.getId()
                + "), Vendor ID: " + item.getVendorId());

        if (item.getVendorId() == null) {
            throw new RuntimeException("Item has no assigned vendor. Cannot place order.");
        }

        order.setVendorId(item.getVendorId()); // Force link to correct vendor
        order.setTotalPrice(item.getPrice() * order.getQuantity());
        order.setStatus("PENDING");

        System.out.println(
                "DEBUG: Saving order for User ID: " + order.getUserId() + " with Status: " + order.getStatus());

        return orderRepository.save(order);
    }

    public List<OrderResponse> getOrdersForVendor(Long vendorId) {
        List<Order> orders = orderRepository.findByVendorId(vendorId);
        return orders.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public java.util.Map<String, Object> getVendorStats(Long vendorId) {
        long totalItems = itemRepository.countByVendorId(vendorId);
        long activeOrders = orderRepository.countByVendorIdAndStatusIn(vendorId, List.of("PENDING", "ACCEPTED"));

        // Handle null if no completed orders exist
        Double revenue = orderRepository.sumTotalPriceByVendorIdAndStatus(vendorId, "COMPLETED");
        double totalRevenue = (revenue != null) ? revenue : 0.0;

        return java.util.Map.of(
                "totalItems", totalItems,
                "activeOrders", activeOrders,
                "totalRevenue", totalRevenue);
    }

    public Order updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setStatus(status);
        return orderRepository.save(order);
    }

    // Refactored method to return OrderResponse list
    public List<OrderResponse> getOrdersForUser(Long userId) {
        List<Order> orders = orderRepository.findByUserId(userId);
        return orders.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    private OrderResponse convertToDto(Order order) {
        OrderResponse dto = new OrderResponse();
        dto.setId(order.getId());
        dto.setVendorId(order.getVendorId());
        dto.setUserId(order.getUserId());
        dto.setItemId(order.getItemId());
        dto.setQuantity(order.getQuantity());
        dto.setTotalPrice(order.getTotalPrice());
        dto.setStatus(order.getStatus());
        dto.setCreatedAt(order.getCreatedAt());

        // Fetch Item Details
        itemRepository.findById(order.getItemId()).ifPresent(item -> {
            dto.setItemName(item.getName());
            dto.setItemPrice(item.getPrice());
            dto.setItemImageUrl(item.getImageUrl());
        });

        // Fetch User Details
        userRepository.findById(order.getUserId()).ifPresent(user -> {
            dto.setUserName(user.getName());
            dto.setUserEmail(user.getEmail());
            dto.setUserPhone(user.getPhone());
        });

        // Fetch Vendor Details
        userRepository.findById(order.getVendorId()).ifPresent(vendor -> {
            dto.setVendorName(vendor.getName());
            dto.setVendorEmail(vendor.getEmail());
            dto.setVendorPhone(vendor.getPhone());
        });

        return dto;
    }

}
