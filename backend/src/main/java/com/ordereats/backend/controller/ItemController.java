package com.ordereats.backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordereats.backend.entity.Item;
import com.ordereats.backend.service.ItemService;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:5173")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    // ✅ ADD ITEM
    // ✅ ADD ITEM
    @PostMapping
    public org.springframework.http.ResponseEntity<?> addItem(@RequestBody Item item) {
        System.out
                .println("DEBUG: Received Add Item Request: " + item.getName() + " for Vendor: " + item.getVendorId());

        if (item.getVendorId() == null) {
            return org.springframework.http.ResponseEntity.badRequest()
                    .body(java.util.Map.of("message", "Error: Vendor ID is missing. Please re-login."));
        }

        try {
            Item savedItem = itemService.addItem(item);
            return org.springframework.http.ResponseEntity.ok(savedItem);
        } catch (Exception e) {
            System.err.println("DEBUG: Error adding item: " + e.getMessage());
            e.printStackTrace();
            // Return JSON with error message
            return org.springframework.http.ResponseEntity
                    .status(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(java.util.Map.of("message", "Backend Error: " + e.getMessage()));
        }
    }

    // ✅ GET ALL ITEMS (IMPORTANT)
    // ✅ GET ALL ITEMS (IMPORTANT)
    @GetMapping
    public List<Item> getAllItems() {
        return itemService.getAllItems();
    }

    @GetMapping("/vendor/{vendorId}")
    public org.springframework.http.ResponseEntity<?> getVendorItems(@PathVariable Long vendorId) {
        try {
            List<Item> items = itemService.getVendorItems(vendorId);
            return org.springframework.http.ResponseEntity.ok(items);
        } catch (Exception e) {
            e.printStackTrace();
            return org.springframework.http.ResponseEntity
                    .status(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(java.util.Map.of("message", "Backend Error: " + e.getMessage()));
        }
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/vendor/{vendorId}")
    public org.springframework.http.ResponseEntity<?> clearVendorItems(@PathVariable Long vendorId) {
        System.out.println("DEBUG: Clearing items for Vendor ID: " + vendorId);
        try {
            itemService.clearVendorMenu(vendorId);
            return org.springframework.http.ResponseEntity.ok("Menu cleared successfully");
        } catch (Exception e) {
            System.err.println("DEBUG: Error clearing vendor items: " + e.getMessage());
            return org.springframework.http.ResponseEntity
                    .status(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Backend Error: " + e.getMessage());
        }
    }

    @org.springframework.web.bind.annotation.DeleteMapping("/{id}")
    public org.springframework.http.ResponseEntity<?> deleteItem(@PathVariable Long id) {
        try {
            itemService.deleteItem(id);
            return org.springframework.http.ResponseEntity.ok("Item deleted successfully");
        } catch (Exception e) {
            return org.springframework.http.ResponseEntity
                    .status(org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Backend Error: " + e.getMessage());
        }
    }
}
