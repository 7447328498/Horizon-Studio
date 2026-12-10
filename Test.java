public class Test {
    public static void main(String[] args) {
        String base32Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
        byte[] original = new byte[]{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20};
        // encode
        StringBuilder sb = new StringBuilder();
        int val = 0, bits = 0;
        for (byte b : original) {
            val = (val << 8) | (b & 0xFF);
            bits += 8;
            while (bits >= 5) {
                bits -= 5;
                sb.append(base32Chars.charAt((val >> bits) & 0x1F));
            }
        }
        if (bits > 0) sb.append(base32Chars.charAt((val << (5 - bits)) & 0x1F));
        String encoded = sb.toString();
        System.out.println("Encoded: " + encoded);

        // decode with current code
        byte[] result = new byte[20];
        val = 0; bits = 0; int index = 0;
        for (int i = 0; i < encoded.length(); i++) {
            char c = encoded.charAt(i);
            int charVal = base32Chars.indexOf(c);
            val = (val << 5) | charVal;
            bits += 5;
            if (bits >= 8) {
                bits -= 8;
                if (index < 20) {
                    result[index++] = (byte) ((val >> bits) & 0xFF);
                }
            }
        }
        System.out.println("Original: " + java.util.Arrays.toString(original));
        System.out.println("Decoded:  " + java.util.Arrays.toString(result));
        System.out.println("Matches:  " + java.util.Arrays.equals(original, result));
    }
}
