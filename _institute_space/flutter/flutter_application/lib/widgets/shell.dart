import 'package:flutter/material.dart';
import 'package:flutter_application/constants.dart';
import 'package:flutter_application/widgets/drawer.dart';
import 'package:go_router/go_router.dart';

class Shell extends StatelessWidget {
  final Widget child;
  final String path;

  const Shell({
    super.key,
    required this.child,
    required this.path
  });

  @override
  Widget build(BuildContext context) {
    final pageData = routes[path];
    if (pageData == null) throw 'Unknown route: $path';

    return Scaffold(
      appBar: AppBar(
        title: Text(pageData.label),
      ),
      body: child,
      drawer: Drawer(
        child: Column(
          children: [
            Expanded(child: DrawerMenu(path)),
            SafeArea(
              top: false,
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: ElevatedButton(
                  style: TextButton.styleFrom(
                    backgroundColor: Theme.of(context).colorScheme.errorContainer,
                    foregroundColor: Theme.of(context).colorScheme.onErrorContainer,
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
