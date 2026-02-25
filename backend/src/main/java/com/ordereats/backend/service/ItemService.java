package com.ordereats.backend.service;

import com.ordereats.backend.entity.Item;
import com.ordereats.backend.repository.ItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final com.ordereats.backend.repository.OrderRepository orderRepository;

    public ItemService(ItemRepository itemRepository,
            com.ordereats.backend.repository.OrderRepository orderRepository) {
        this.itemRepository = itemRepository;
        this.orderRepository = orderRepository;
    }

    public Item addItem(Item item) {
        return itemRepository.save(item);
    }

    public List<Item> getVendorItems(Long vendorId) {
        return itemRepository.findByVendorId(vendorId);
    }

    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    @org.springframework.transaction.annotation.Transactional
    public void clearVendorMenu(Long vendorId) {
        // 1. Get all items for this vendor
        List<Item> items = itemRepository.findByVendorId(vendorId);
        if (items.isEmpty()) {
            return; // Nothing to delete
        }

        // 2. Extract IDs
        List<Long> itemIds = items.stream().map(Item::getId).toList();

        // 3. Delete ANY order that references these items (prevents FK constraint
        // violation)
        if (!itemIds.isEmpty()) {
            orderRepository.deleteByItemIdIn(itemIds);
        }

        // 4. Then delete items
        itemRepository.deleteAll(items);
    }

    @org.springframework.transaction.annotation.Transactional
    public void deleteItem(Long itemId) {
        // 1. Delete orders referencing this item
        orderRepository.deleteByItemId(itemId);
        // 2. Delete the item
        itemRepository.deleteById(itemId);
    }
}
