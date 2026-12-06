import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class GoBack extends StatelessWidget {
  final String path;
  const GoBack(this.path, { super.key });

  @override
  Widget build(BuildContext context) {
    return IconButton(
      icon: Icon(Icons.arrow_back),
      onPressed: () => context.go(path),
    );
  }
}