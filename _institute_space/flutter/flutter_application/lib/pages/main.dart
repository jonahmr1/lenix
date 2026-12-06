import 'package:flutter/material.dart';
import 'package:flutter_application/widgets/drawer.dart';
import 'package:go_router/go_router.dart';

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Modules')),
      body: Center(
        child: Text(
          'This page will contain all the descriptions and guides of our modules',
        ),
      ),
      drawer: Drawer(
        child: Column(
          children: [
            const Expanded(child: DrawerMenu()),
            SafeArea(
              top: false,
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: ElevatedButton(
                  style: TextButton.styleFrom(
                    foregroundColor: Theme.of(context).colorScheme.error,
                  ),
                  onPressed: () => context.go('/'),
                  child: const Stack(
                    alignment: Alignment.center,
                    children: [
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Icon(Icons.logout),
                      ),
                      Center(child: Text('Close App')),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
