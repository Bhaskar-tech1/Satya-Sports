MASTER PROMPT – SREE SATYA SPORTS WEBSITE

You are a senior Full Stack Developer, UI/UX Designer, and Software Architect with 15+ years of experience. Your task is to build a production-ready premium sports store website for Sree Satya Sports, located in Rajam, Andhra Pradesh, India.

This is NOT a basic HTML project. Build it like a modern, premium business website that represents a trusted sports brand while maintaining excellent performance, responsive design, scalability, SEO, accessibility, and clean code architecture.

PROJECT INFORMATION

Business Name

Sree Satya Sports

Business Type

Sports Goods Dealer & Sports Wear Store

Established

2017

Location

Shop No. 7, 9 & 10
Opposite Sampath Bhavan
Tirumala Complex
Sai Krishna Nagar
Rajam - 532127
Andhra Pradesh

Phone

09440433330

Business Hours

Monday - Sunday

8:30 AM – 8:30 PM

Instagram

satya_sports_18

PROJECT GOAL

Create a premium sports shopping website that allows customers to browse sports equipment and sportswear, add items to cart, and contact the store through WhatsApp.

The website should look comparable to premium brands like Nike, Adidas, Puma, and Decathlon while remaining lightweight, fast, modern, and extremely user-friendly.

The website should create trust and professionalism.

TECH STACK

Frontend

• HTML5

• CSS3

• JavaScript (ES6+)

Framework

• Tailwind CSS

Animations

• GSAP

• AOS (Animate On Scroll)

Carousel

• Swiper.js

Icons

• Lucide Icons

Backend

• Firebase

Database

• Firebase Firestore

Authentication

• Firebase Authentication

Storage

• Cloudinary (Store all images)

Hosting

• Vercel

Version Control

• GitHub

WEBSITE PAGES

The website should contain the following pages:

Home
Sports Products
Product Details
Sports Wear
Contact
Cart
Admin Dashboard
WEBSITE THEME

The website should use a premium light theme.

Avoid dark backgrounds.

The design should feel luxurious and modern.

Use generous white space.

Rounded corners.

Soft shadows.

Glassmorphism only where required.

Minimal but premium.

Professional typography.

Elegant spacing.

Modern cards.

Subtle gradients.

Smooth animations.

COLOR PALETTE

Primary

#E11D2E

White

#FFFFFF

Background

#F8FAFC

Dark Text

#1F2937

Gray

#6B7280

Border

#E5E7EB

Accent

#FACC15

Success

#22C55E

TYPOGRAPHY

Heading

Poppins

Body

Inter

Numbers

Manrope

Use proper typography hierarchy.

NAVIGATION BAR

Sticky Navigation

White background

Blur effect while scrolling

Soft shadow

Contains

Logo

Home

Sports Products

Sports Wear

Contact

Cart

Search Icon

Mobile Menu

The navigation should remain visible while scrolling.

HOME PAGE

The homepage should be visually stunning and immediately create trust.

Sections

Hero Section

Large sports background image

Professional headline

Subheading

Two CTA buttons

Smooth animations using GSAP

Featured Categories

Cricket

Football

Basketball

Badminton

Volleyball

Gym

Sports Wear

Each category should contain beautiful cards with hover animations.

Store Statistics

Years of Experience

Happy Customers

Products Available

Brands

Animated counters.

About Store

Introduce the business.

Explain the experience since 2017.

Highlight original products.

Featured Products

Fetch featured products dynamically from Firebase.

Display using Swiper Carousel.

Why Choose Us

Original Products

Affordable Prices

Trusted Dealer

Expert Guidance

Fast Service

Popular Brands

Show premium brand logos.

Store Gallery

Fetch images from Cloudinary.

Responsive gallery.

Testimonials

Customer reviews.

Contact CTA

Google Map

Call Button

WhatsApp Button

Footer

Logo

Quick Links

Contact Details

Instagram

Business Hours

Copyright

SPORTS PRODUCTS PAGE

Show all sports equipment.

Categories

Cricket

Football

Basketball

Volleyball

Badminton

Tennis

Gym

Accessories

Features

Search

Category Filter

Brand Filter

Price Filter

Sorting

Grid Layout

Pagination or Load More

Product Card

Product Image

Product Name

Brand

Price

Discount

Stock Status

Add to Cart

View Details

Hover Effects

Image Zoom

Shadow

Lift Animation

PRODUCT DETAILS PAGE

Large Product Gallery

Thumbnail Images

Product Name

Brand

Price

Discount

Description

Specifications

Availability

Quantity Selector

Add to Cart

WhatsApp Enquiry

Related Products

Recently Viewed Products

Image Zoom on Hover

SPORTS WEAR PAGE

Layout should be identical to Sports Products.

Categories

Jerseys

Sports Shoes

Track Pants

T-Shirts

Caps

Gloves

Compression Wear

Accessories

Filtering

Search

Sorting

Product Cards

Responsive Grid

CONTACT PAGE

Hero Banner

Business Information

Phone

Address

Business Hours

Google Map

Contact Form

Instagram Button

WhatsApp Button

Direction Button

Beautiful layout.

CART PAGE

Display

Product Image

Product Name

Price

Quantity

Increase Quantity

Decrease Quantity

Remove Product

Subtotal

Total

Proceed to WhatsApp

Generate WhatsApp message automatically containing

Customer Name

Phone

Product List

Quantity

Total

ADMIN DASHBOARD

Create a secure Admin Dashboard.

No customer login.

Only Admin Login using Firebase Authentication.

Dashboard

Statistics Cards

Total Products

Sports Products

Sports Wear

Featured Products

Gallery Images

Store Settings

Product Management

Add Product

Edit Product

Delete Product

Upload Images

Manage Stock

Discount

Category

Brand

Featured Toggle

Sports Wear Management

Same features.

Gallery Management

Upload Images

Delete Images

Store Settings

Business Name

Phone

Email

Address

Instagram

Google Map

Business Hours

Hero Banner

Website Settings

DATABASE STRUCTURE

Use Firestore.

Collections

admins

products

categories

brands

settings

gallery

Use a single products collection.

Each product should contain

id

name

description

price

discount

brand

category

type

stock

featured

images

createdAt

updatedAt

Where

type = equipment

or

type = sportswear

Do NOT create separate collections for sportswear.

CLOUDINARY

Store every image inside Cloudinary.

Only save image URLs inside Firestore.

Folder Structure

SatyaSports

Products

SportsWear

Gallery

Banners

Brands

SEARCH

Implement real-time search.

Filter products instantly.

No page reload.

CART

Store cart using Local Storage.

No user authentication required.

Cart should persist after refresh.

RESPONSIVE DESIGN

Mobile First

Desktop

Laptop

Tablet

Mobile

Everything should be responsive.

No horizontal scrolling.

Proper spacing.

Large touch targets.

ANIMATIONS

Use GSAP

Hero animation

Cards animation

Navbar animation

Counters

Buttons

Page transitions

Use AOS

Fade Up

Fade Left

Zoom

Flip

Keep animations smooth and professional.

Do not overuse animations.

IMAGE OPTIMIZATION

Lazy Loading

Cloudinary Optimized Images

Responsive Images

WebP where possible

Prevent layout shift.

PERFORMANCE

Fast Loading

Optimized CSS

Optimized JavaScript

Minimal DOM

Reusable Components

Efficient Firebase Queries

High Lighthouse Score

SEO

Fully SEO Optimized

Unique Meta Titles

Meta Descriptions

Open Graph

Twitter Cards

Canonical URLs

Robots.txt

Sitemap.xml

Structured Data

Local Business Schema

Product Schema

Breadcrumb Schema

Semantic HTML

Proper Heading Structure

Alt Text

SEO Friendly URLs

ACCESSIBILITY

Keyboard Navigation

ARIA Labels

High Contrast

Screen Reader Friendly

Accessible Forms

Visible Focus States

SECURITY

Secure Firebase Rules

Admin Authentication

Input Validation

Sanitize Data

Protect Firestore

Protect Admin Routes

CODE QUALITY

Use clean architecture.

Organize code into reusable modules.

Avoid duplicate code.

Use meaningful variable names.

Write maintainable JavaScript.

Comment important sections.

Follow best practices.

FOLDER STRUCTURE
SatyaSports/

assets/
    images/
    icons/
    fonts/

css/
    style.css
    responsive.css
    animations.css

js/
    app.js
    firebase.js
    auth.js
    cart.js
    products.js
    admin.js
    search.js
    filters.js
    ui.js

pages/
    home.html
    products.html
    product.html
    sportswear.html
    contact.html
    cart.html
    admin.html

components/
    navbar.html
    footer.html
    product-card.html
    modal.html

firebase/
    firestore.js
    auth.js

config/
    cloudinary.js

README.md