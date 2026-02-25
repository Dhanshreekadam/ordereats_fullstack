package com.ordereats.backend.repository;

import com.ordereats.backend.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByVendorId(Long vendorId);

    void deleteByVendorId(Long vendorId);

    long countByVendorId(Long vendorId);
}
