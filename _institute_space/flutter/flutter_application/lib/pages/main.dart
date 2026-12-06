import 'package:flutter/material.dart';
import 'package:flutter_application/widgets/drawer.dart';

class MainApp extends StatelessWidget {
  const MainApp({ super.key });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Modules'),
      ),
      body: Center(
        child: Text('This page will contain all the descriptions and guides of our modules'),
      ),
      drawer: Drawer(
        child: DrawerMenu(),
      ),
    );
  }
}