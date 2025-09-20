package com.horizonenergy.backend.dto;

public class CommentRequest {
    private Integer userId;
    private Integer productId;
    private String content;
    private Integer rating;

    // Constructors
    public CommentRequest() {}

    public CommentRequest(Integer userId, Integer productId, String content, Integer rating) {
        this.userId = userId;
        this.productId = productId;
        this.content = content;
        this.rating = rating;
    }

    // Getters and setters
    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }

    public Integer getProductId() { return productId; }
    public void setProductId(Integer productId) { this.productId = productId; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
}
