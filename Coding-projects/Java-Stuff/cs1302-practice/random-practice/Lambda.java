import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.function.Consumer;
import java.util.function.IntFunction;
import java.util.function.Predicate;

public class Lambda {
    public static void main(String[] args) {
        Predicate<String> isLong = (String str) -> {
            return str.length() > 4; 
        };

        IntFunction<String> bar = (int length) -> {
            String result = "";
            for (int i = 0; i < length; i++) {
                result += "#";
            }
            return result;
        }; // lambda

        Comparator<String> byLength = (String str1, String str2) -> {
            return str1.length() - str2.length();
        }; // lambda

        Consumer<String> show = (String str) -> {
            System.out.println(String.format("%s %s", str.toUpperCase(), bar.apply(str.length())));
        }; // lambda

        List<String> myStringList = new ArrayList<>();
        
        // Add elements
        myStringList.add("Apple");
        myStringList.add("Banana");
        myStringList.add("Oranges");
        myStringList.add("IceCream");
        myStringList.add("Pear");
        myStringList.add("Lime");

        System.out.println(myStringList); // before
        myStringList.sort(byLength);
        System.out.println(myStringList); // after
        

        for (String str : myStringList) { 
            if (isLong.test(str)) {
                show.accept(str);  
            } // if
        } // for
    }
}