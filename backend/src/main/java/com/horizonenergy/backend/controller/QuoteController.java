package com.horizonenergy.backend.controller;

import com.horizonenergy.backend.model.Quote;
import com.horizonenergy.backend.service.QuoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/quotes")
@CrossOrigin(origins = "*")
public class QuoteController {

    @Autowired
    private QuoteService quoteService;

    @PostMapping
    public ResponseEntity<Quote> createQuote(@RequestBody Quote quote) {
        try {
            Quote createdQuote = quoteService.createQuote(quote);
            return ResponseEntity.ok(createdQuote);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Quote>> getAllQuotes() {
        List<Quote> quotes = quoteService.getAllQuotes();
        return ResponseEntity.ok(quotes);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Quote> getQuoteById(@PathVariable Long id) {
        Optional<Quote> quote = quoteService.getQuoteById(id);
        return quote.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Quote> updateQuote(@PathVariable Long id, @RequestBody Quote quoteDetails) {
        Quote updatedQuote = quoteService.updateQuote(id, quoteDetails);
        if (updatedQuote != null) {
            return ResponseEntity.ok(updatedQuote);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Quote>> getQuotesByStatus(@PathVariable String status) {
        List<Quote> quotes = quoteService.getQuotesByStatus(status);
        return ResponseEntity.ok(quotes);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Quote>> searchQuotes(@RequestParam String term) {
        List<Quote> quotes = quoteService.searchQuotes(term);
        return ResponseEntity.ok(quotes);
    }
} 