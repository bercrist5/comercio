<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class CartController extends Controller
{
    public function getCart(Request $request)
    {
        $cart = $this->getOrCreateCart($request);
        
        $cart->load('items.product');
        
        return response()->json($cart);
    }

    public function addToCart(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $product = Product::findOrFail($request->product_id);

        // Verificar stock
        if ($product->stock < $request->quantity) {
            return response()->json([
                'message' => 'Insufficient stock. Available: ' . $product->stock
            ], 400);
        }

        $cart = $this->getOrCreateCart($request);

        $cartItem = CartItem::where('cart_id', $cart->id)
            ->where('product_id', $request->product_id)
            ->first();

        if ($cartItem) {
            // Actualizar cantidad si el producto ya está en el carrito
            $newQuantity = $cartItem->quantity + $request->quantity;
            
            // Verificar stock nuevamente
            if ($product->stock < $newQuantity) {
                return response()->json([
                    'message' => 'Insufficient stock. Available: ' . $product->stock
                ], 400);
            }
            
            $cartItem->update([
                'quantity' => $newQuantity,
                'price' => $product->price
            ]);
        } else {
            // Crear nuevo item en el carrito
            $cartItem = CartItem::create([
                'cart_id' => $cart->id,
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
                'price' => $product->price
            ]);
        }

        $cart->load('items.product');

        return response()->json($cart);
    }

    public function updateCartItem(Request $request, $itemId)
    {
        $validator = Validator::make($request->all(), [
            'quantity' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $cart = $this->getOrCreateCart($request);
        
        $cartItem = CartItem::where('id', $itemId)
            ->where('cart_id', $cart->id)
            ->firstOrFail();

        $product = Product::findOrFail($cartItem->product_id);

        // Verificar stock
        if ($product->stock < $request->quantity) {
            return response()->json([
                'message' => 'Insufficient stock. Available: ' . $product->stock
            ], 400);
        }

        $cartItem->update([
            'quantity' => $request->quantity,
            'price' => $product->price
        ]);

        $cart->load('items.product');

        return response()->json($cart);
    }

    public function removeFromCart($itemId)
    {
        $cart = $this->getOrCreateCart(request());
        
        $cartItem = CartItem::where('id', $itemId)
            ->where('cart_id', $cart->id)
            ->firstOrFail();

        $cartItem->delete();

        $cart->load('items.product');

        return response()->json($cart);
    }

    public function clearCart()
    {
        $cart = $this->getOrCreateCart(request());
        
        $cart->items()->delete();

        return response()->json(['message' => 'Cart cleared successfully']);
    }

    private function getOrCreateCart(Request $request)
    {
        if (Auth::check()) {
            $cart = Cart::firstOrCreate(['user_id' => Auth::id()]);
        } else {
            $sessionId = $request->session()->getId();
            $cart = Cart::firstOrCreate(['session_id' => $sessionId]);
        }

        return $cart;
    }
}