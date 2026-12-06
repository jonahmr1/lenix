import 'package:flutter/material.dart';
import 'package:flutter_application/constants.dart';
import 'package:flutter_application/widgets/back.dart';

class CoursesApp extends StatelessWidget {
  const CoursesApp({super.key});

  @override
  Widget build(BuildContext context) {
    final List<String> products = ['bread', 'milk', 'eggs', 'tomato', 'coffee'];
    return Scaffold(
      appBar: AppBar(
        title: Text(routes['courses']?.label ?? 'ErrOR'),
        leading: const GoBack('/main'),
      ),
      body: ListView.builder(
        itemCount: products.length,
        itemBuilder: (context, index) {
          return ListTile(
            leading: const Icon(Icons.shopping_cart),
            title: Text(products[index]),
          );
        },
      ),
    );
  }
}
