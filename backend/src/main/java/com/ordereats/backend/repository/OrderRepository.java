package com.ordereats.backend.repository;

import com.ordereats.backend.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserId(Long userId);

    List<Order> findByVendorId(Long vendorId);

    void deleteByVendorId(Long vendorId);

    void deleteByItemIdIn(List<Long> itemIds);

    void deleteByItemId(Long itemId);

    long countByVendorIdAndStatusIn(Long vendorId, java.util.List<String> statuses);

    @org.springframework.data.jpa.repository.Query("SELECT SUM(o.totalPrice) FROM Order o WHERE o.vendorId = :vendorId AND o.status = :status")
    Double sumTotalPriceByVendorIdAndStatus(@org.springframework.data.repository.query.Param("vendorId") Long vendorId,
            @org.springframework.data.repository.query.Param("status") String status);
}
